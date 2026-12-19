/* Chat widget: Inzhenernyi profil. Answers come from /api/chat. */
(function () {
  "use strict";
  if (document.getElementById("ipc")) return;

  var CONTACT = "inzhenernyi@sami.education";
  var CHIPS = [
    "Що ліцей має зробити до 15 березня?",
    "Чи можна взяти лише один курс?",
    "Хто може викладати фізику БпЛА?",
    "Коли навчання для вчительства?",
    "Що таке «Розумна сила»?"
  ];
  var FAIL = "Не вдалося отримати відповідь. Спробуйте ще раз або напишіть команді проєкту: " + CONTACT;

  var wrap = document.createElement("div");
  wrap.innerHTML =
    '<button id="ipc-open" type="button" aria-controls="ipc" aria-expanded="false">Запитати ШІ-помічника</button>' +
    '<section id="ipc" hidden aria-label="Чат з помічником Інженерного профілю">' +
    '<div class="t"><div><b>Помічник Інженерного профілю</b><span>// відповідає ШІ на основі відкритих матеріалів</span></div>' +
    '<button class="x" type="button" id="ipc-x" aria-label="Закрити чат">×</button></div>' +
    '<div class="lg" id="ipc-log" aria-live="polite"></div>' +
    '<div class="ch" id="ipc-ch"></div>' +
    '<button type="button" class="mr" id="ipc-mr" hidden>Показати підказки</button>' +
    '<form id="ipc-f"><textarea id="ipc-q" rows="1" placeholder="Ваше питання…" aria-label="Ваше питання" maxlength="600"></textarea>' +
    '<button class="sd" id="ipc-s" type="submit">Надіслати</button></form>' +
    '<div class="nt">Не надсилайте в чат персональні дані. Відповідь може бути неточною: важливе уточнюйте в команди проєкту.</div>' +
    "</section>";
  while (wrap.firstChild) document.body.appendChild(wrap.firstChild);

  function $(id) { return document.getElementById(id); }
  var box = $("ipc"), openB = $("ipc-open"), log = $("ipc-log"), q = $("ipc-q"),
      f = $("ipc-f"), send = $("ipc-s"), chips = $("ipc-ch"), more = $("ipc-mr");
  var hist = [], busy = false;

  function addText(el, text) {
    text.split(/(https:\/\/[^\s)»"]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g).forEach(function (p) {
      if (/^https:\/\//.test(p) || /^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(p)) {
        // Розділові знаки в кінці речення не входять у посилання (інакше адреса бита).
        var tail = (p.match(/[.,;:!?]+$/) || [""])[0];
        var u = tail ? p.slice(0, -tail.length) : p;
        var a = document.createElement("a");
        var mail = u.indexOf("@") > 0 && u.indexOf("https://") !== 0;
        a.href = mail ? "mailto:" + u : u;
        a.textContent = u;
        if (!mail) { a.target = "_blank"; a.rel = "noopener"; }
        el.appendChild(a);
        if (tail) el.appendChild(document.createTextNode(tail));
      } else if (p) el.appendChild(document.createTextNode(p));
    });
  }
  function render(el, text) {
    el.textContent = "";
    var i = text.lastIndexOf("Джерело:");
    addText(el, (i >= 0 ? text.slice(0, i) : text).trim());
    if (i >= 0) {
      var s = document.createElement("span");
      s.className = "src";
      s.textContent = "// " + text.slice(i).trim();
      el.appendChild(s);
    }
  }
  function bubble(cls, text) {
    var d = document.createElement("div");
    d.className = "m " + cls;
    if (cls === "u") d.textContent = text; else render(d, text);
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function hideChips() { chips.hidden = true; more.hidden = false; more.textContent = "Показати підказки"; }

  bubble("b", "Вітаю! Я відповідаю на питання про інженерний профіль старшої школи: курси, терміни, навчання вчительства, обладнання, партнерство. Що вас цікавить?");
  CHIPS.forEach(function (c, i) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = c; b.setAttribute("data-i", i);
    chips.appendChild(b);
  });
  chips.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b) ask(CHIPS[+b.getAttribute("data-i")]);
  });
  more.addEventListener("click", function () {
    var show = chips.hidden;
    chips.hidden = !show;
    more.textContent = show ? "Сховати підказки" : "Показати підказки";
  });
  openB.addEventListener("click", function () {
    box.hidden = false; openB.hidden = true; document.documentElement.classList.add("ipc-on"); openB.setAttribute("aria-expanded", "true"); q.focus();
  });
  $("ipc-x").addEventListener("click", function () {
    box.hidden = true; openB.hidden = false; document.documentElement.classList.remove("ipc-on"); openB.setAttribute("aria-expanded", "false"); openB.focus();
  });
  box.addEventListener("keydown", function (e) { if (e.key === "Escape") $("ipc-x").click(); });
  f.addEventListener("submit", function (e) { e.preventDefault(); ask(q.value); });
  q.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(q.value); }
  });

  function ask(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    busy = true; send.disabled = true; q.value = ""; hideChips();
    bubble("u", text);
    var out = bubble("b wait", "Шукаю відповідь…");
    var messages = hist.slice(-6).concat([{ role: "user", content: text }]);
    // Якщо модель не відповіла за 90 с, показуємо повідомлення замість вічного «Шукаю відповідь…».
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 90000) : 0;
    fetch("/api/chat", {
      signal: ctrl ? ctrl.signal : undefined,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: messages })
    })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (data) { return { ok: r.ok, data: data }; });
      })
      .then(function (res) {
        out.classList.remove("wait");
        if (res.ok && res.data && res.data.answer) {
          render(out, res.data.answer);
          hist.push({ role: "user", content: text }, { role: "assistant", content: res.data.answer });
        } else {
          out.classList.add("err");
          render(out, (res.data && res.data.message) || FAIL);
        }
      })
      .catch(function () {
        out.classList.remove("wait"); out.classList.add("err"); render(out, FAIL);
      })
      .then(function () {
        clearTimeout(timer);
        busy = false; send.disabled = false; log.scrollTop = log.scrollHeight; q.focus();
      });
  }
})();
