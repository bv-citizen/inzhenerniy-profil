(function () {
  var b = document.querySelector(".burger"), m = document.getElementById("main-menu"); if (!b || !m) return;
  function set(o) { b.setAttribute("aria-expanded", o ? "true" : "false"); document.body.classList.toggle("menu-open", o); }
  b.addEventListener("click", function () {
    var open = b.getAttribute("aria-expanded") !== "true"; set(open);
    if (open) { var a = m.querySelector("a"); if (a && getComputedStyle(m).display !== "none") a.focus(); }
  });
  m.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && b.getAttribute("aria-expanded") === "true") { set(false); b.focus(); } });
})();
(function () {
  var t = document.getElementById("au-track"); if (!t) return;
  document.querySelectorAll(".au-btn").forEach(function (b) {
    b.addEventListener("click", function () { var c = t.querySelector(".au"); var w = c ? c.getBoundingClientRect().width + 16 : 300; t.scrollBy({ left: w * Number(b.dataset.dir), behavior: "smooth" }); });
  });
  t.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault(); var c = t.querySelector(".au"); var w = c ? c.getBoundingClientRect().width + 16 : 300;
    t.scrollBy({ left: e.key === "ArrowRight" ? w : -w, behavior: "smooth" });
  });
})();
(function () {
  var el = document.querySelector(".countdown"); if (!el) return;
  var end = new Date(el.getAttribute("data-deadline")).getTime();
  function pl(n, a, b, c) { var m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return a; if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return b; return c; }
  function tick() {
    var ms = Math.max(0, end - Date.now()), d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
    el.querySelector('[data-cd="d"]').textContent = d;
    el.querySelector('[data-cdl="d"]').textContent = pl(d, "день", "дні", "днів");
    el.querySelector('[data-cd="h"]').textContent = String(h).padStart(2, "0");
    el.querySelector('[data-cd="m"]').textContent = String(m).padStart(2, "0");
  }
  tick(); setInterval(tick, 30000);
})();
(function () {
  document.querySelectorAll(".yt[data-yt]").forEach(function (box) {
    var a = box.querySelector(".yt-btn"); if (!a) return;
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + box.getAttribute("data-yt") + "?autoplay=1&rel=0";
      f.title = a.getAttribute("aria-label").replace("Відтворити відео ", "");
      f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true; f.loading = "lazy";
      box.innerHTML = ""; box.appendChild(f); f.focus();
    });
  });
})();
(function () {
  var egg = document.querySelector(".egg"), hero = document.querySelector(".hero"), note = document.querySelector(".egg-note");
  if (!egg || !hero) return;
  function go() { hero.classList.remove("egg-on"); void hero.offsetWidth; hero.classList.add("egg-on"); if (note) note.hidden = false; }
  egg.addEventListener("click", go);
  var buf = "";
  document.addEventListener("keydown", function (e) {
    if (e.target.closest("input, textarea")) return;
    buf = (buf + (e.key || "")).slice(-8).toLowerCase();
    if (buf.indexOf("профіль") !== -1 || buf.indexOf("profil") !== -1) { go(); buf = ""; }
  });
})();
(function () {
  document.querySelectorAll("#hrafik").forEach(function (sec) {
    var btns = sec.querySelectorAll(".st-btn"), panels = sec.querySelectorAll(".tl-st");
    function show(n) {
      panels.forEach(function (p) { p.hidden = p.id !== "st-" + n; });
      btns.forEach(function (b) { var on = b.getAttribute("data-st") === n; b.classList.toggle("on", on); if (b.hasAttribute("aria-expanded") || b.classList.contains("lane")) b.setAttribute("aria-expanded", on ? "true" : "false"); });
      sec.querySelector(".tl").setAttribute("data-active", n);
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-st")); }); });
    show("1");
  });
})();
(function () {
  var tabs = [].slice.call(document.querySelectorAll(".pn-node")); if (!tabs.length) return;
  var lines = document.querySelectorAll(".pl-line"), net = document.querySelector(".pnet");
  function sel(t, focus) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1; var p = document.getElementById(x.getAttribute("aria-controls")); if (p) p.hidden = !on; });
    lines.forEach(function (l) { l.classList.toggle("on", l.getAttribute("data-p") === t.getAttribute("data-p")); });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { sel(t); });
    t.addEventListener("mouseenter", function () { if (net) net.setAttribute("data-hover", t.getAttribute("data-p")); });
    t.addEventListener("mouseleave", function () { if (net) net.removeAttribute("data-hover"); });
    t.addEventListener("keydown", function (e) {
      var k = e.key, n = null;
      if (k === "ArrowRight" || k === "ArrowDown") n = tabs[(i + 1) % tabs.length];
      if (k === "ArrowLeft" || k === "ArrowUp") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (k === "Home") n = tabs[0]; if (k === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); sel(n, true); }
    });
  });
  sel(tabs[0]);
})();
/* Мобільна версія головної: блоки згорнуті, розгортаються по кліку */
(function () {
  var secs = [].slice.call(document.querySelectorAll("main > section[id]")).filter(function (s) {
    return s.id !== "dokluchytysia" && s.querySelector(":scope > .wrap > .head h2");
  });
  if (secs.length < 4) return;
  var mq = window.matchMedia("(max-width: 700px)"), built = false;
  function setOpen(s, v) {
    s.classList.toggle("acc-closed", !v);
    var b = s.querySelector(".acc-btn");
    if (b) { b.setAttribute("aria-expanded", v ? "true" : "false"); b.querySelector(".acc-l").textContent = v ? "Згорнути ↑" : "Розгорнути ↓"; }
  }
  function build() {
    if (built) return; built = true;
    secs.forEach(function (s) {
      var head = s.querySelector(":scope > .wrap > .head"), h2 = head.querySelector("h2");
      var b = document.createElement("button");
      b.type = "button"; b.className = "acc-btn";
      b.innerHTML = '<span class="acc-t"></span><span class="acc-l mono"></span>';
      b.querySelector(".acc-t").textContent = h2.textContent;
      head.appendChild(b);
      b.addEventListener("click", function () {
        var open = s.classList.contains("acc-closed");
        setOpen(s, open);
        if (open) { s.scrollIntoView({ block: "start", behavior: "smooth" }); document.dispatchEvent(new CustomEvent("acc-open", { detail: s.id })); }
      });
    });
  }
  function apply() {
    if (mq.matches) { build(); document.documentElement.classList.add("acc-on"); secs.forEach(function (s) { setOpen(s, false); }); openHash(); }
    else { document.documentElement.classList.remove("acc-on"); secs.forEach(function (s) { s.classList.remove("acc-closed"); }); }
  }
  function openHash() {
    var id = location.hash.slice(1); if (!id) return;
    var t = document.getElementById(id); if (!t) return;
    var s = t.closest("section"); if (s && secs.indexOf(s) > -1) setOpen(s, true);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]'); if (!a || !mq.matches) return;
    var id = a.getAttribute("href").split("#")[1]; var t = id && document.getElementById(id); if (!t) return;
    var s = t.closest("section"); if (s && secs.indexOf(s) > -1) setOpen(s, true);
  }, true);
  window.addEventListener("hashchange", function () { if (mq.matches) openHash(); });
  if (mq.addEventListener) mq.addEventListener("change", apply); else mq.addListener(apply);
  apply();
})();

/* Інжик — маскот сайту: ходить за курсором, підказує по розділах */
(function () {
  var KEY = "inzhyk-off", off = false;
  try { off = localStorage.getItem(KEY) === "1"; } catch (e) {}
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = window.matchMedia && matchMedia("(pointer: coarse)").matches;
  var el = document.createElement("div");
  el.className = "inzhyk"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<div class="iz-bubble"></div><button class="iz-x" type="button" tabindex="-1" title="Сховати Інжика">×</button>' +
    '<svg viewBox="0 0 64 72"><rect class="iz-ant" x="30" y="2" width="4" height="12"/><rect class="iz-tip" x="26" y="0" width="12" height="8"/>' +
    '<rect class="iz-body" x="6" y="12" width="52" height="46"/><rect class="iz-face" x="14" y="20" width="36" height="24"/>' +
    '<g class="iz-eyes"><rect x="21" y="27" width="7" height="9"/><rect x="36" y="27" width="7" height="9"/></g>' +
    '<rect class="iz-mouth" x="27" y="39" width="10" height="2"/><text class="iz-sl" x="12" y="55">//</text>' +
    '<rect class="iz-leg l" x="16" y="58" width="8" height="12"/><rect class="iz-leg r" x="40" y="58" width="8" height="12"/></svg>';
  document.body.appendChild(el);
  var toggle = document.querySelectorAll(".iz-toggle");
  function setOff(v) { off = v; el.hidden = v; try { localStorage.setItem(KEY, v ? "1" : "0"); } catch (e) {} toggle.forEach(function (b) { b.textContent = v ? "// покликати Інжика" : "// сховати Інжика"; }); }
  toggle.forEach(function (b) { b.addEventListener("click", function () { setOff(!off); if (!off) say("Я знову тут /(^о^)/"); }); });
  el.querySelector(".iz-x").addEventListener("click", function (e) { e.stopPropagation(); setOff(true); });
  setOff(off);

  var bub = el.querySelector(".iz-bubble"), eyes = el.querySelector(".iz-eyes"), tmr;
  var lastSay = Date.now();
  function say(t, ms) { lastSay = Date.now(); bub.textContent = t; el.classList.add("talk"); clearTimeout(tmr); tmr = setTimeout(function () { el.classList.remove("talk"); }, ms || 4200); }
  var x = innerWidth - 110, y = innerHeight - 120, tx = x, ty = y, mx = x, my = y, idle = 0, last = Date.now();
  function park() { tx = innerWidth - 100; ty = innerHeight - 110; }
  if (coarse || reduce) { el.classList.add("parked"); park(); }
  document.addEventListener("mousemove", function (e) {
    if (coarse || reduce) return;
    mx = e.clientX; my = e.clientY; last = Date.now();
    tx = Math.min(innerWidth - 80, mx + 34); ty = Math.min(innerHeight - 90, my + 26);
    var dx = Math.max(-3, Math.min(3, (mx - x) / 60)), dy = Math.max(-2, Math.min(2, (my - y) / 60));
    eyes.setAttribute("transform", "translate(" + dx + " " + dy + ")");
  });
  window.addEventListener("resize", function () { if (coarse || reduce) park(); });
  el.addEventListener("click", function () { el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop"); say(["Привіт! Я Інжик /(^о^)/", "Інженерія — це круто!", "До 15.03 встигнемо (ง'̀-'́)ง", "Тицяй картки — вони живі!"][Math.floor(Math.random() * 4)]); });
  var st = 0;
  window.addEventListener("scroll", function () { if (coarse || reduce) { el.classList.add("walk"); clearTimeout(st); st = setTimeout(function () { el.classList.remove("walk"); }, 300); } }, { passive: true });
  // Пишемо в DOM лише коли щось змінилося: на телефонах Інжик стоїть, і кадр щоразу не перераховується.
  var lastT = "", lastWalk = null, lastIdle = null;
  (function loop() {
    var dx = tx - x, dy = ty - y, d = Math.hypot(dx, dy);
    if (!coarse && !reduce) { x += dx * 0.06; y += dy * 0.06; }
    else { x = tx; y = ty; }
    var tr = "translate(" + Math.round(x) + "px," + Math.round(y) + "px)";
    if (tr !== lastT) { el.style.transform = tr; lastT = tr; }
    if (dx < -2) el.classList.add("flip"); else if (dx > 2) el.classList.remove("flip");
    var w = d > 6 && !coarse && !reduce, i = Date.now() - last > 2500;
    if (w !== lastWalk) { el.classList.toggle("walk", w); lastWalk = w; }
    if (i !== lastIdle) { el.classList.toggle("idle", i); lastIdle = i; }
    if (off || ((coarse || reduce) && d < 0.5)) { setTimeout(function () { requestAnimationFrame(loop); }, 250); return; }
    requestAnimationFrame(loop);
  })();
  var tips = {
    "top": document.documentElement.classList.contains("acc-on") ? "Привіт! Я Інжик /(^о^)/ Тисни «Розгорнути ↓» — і блок відкриється" : "Привіт! Я Інжик /(^о^)/ Покажу, що тут цікавого",
    "kursy": coarse ? "Тисни на картку — розкажу про курс" : "Наведи на картку курсу — вона оживе",
    "rozumna-syla": coarse ? "«Розумна сила» — курс для будь-якого профілю" : "Наведи на «Розумну силу» — модулі закрутяться",
    "dlia-koho": "Обери свою роль ↓",
    "hrafik": "Тисни на етапи графіка — розкажу подробиці",
    "kroky": "Три кроки — і ліцей у грі!",
    "partnery": "Обери партнера на схемі",
    "avtory": "Гортай — тут автори курсів",
    "dokluchytysia": "Обирай картку — і вперед!",
    "pytannia-upr": "Тут відповіді для директорів",
    "pytannia-rod": "Питання для учнівства й родин"
  };
  var seen = {};
  document.addEventListener("acc-open", function (e) { if (!off && tips[e.detail]) { seen[e.detail] = 1; setTimeout(function () { say(tips[e.detail]); }, 500); } });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting || off) return;
        var id = e.target.id || (e.target.classList.contains("deadline") ? "deadline" : e.target.classList.contains("c-hero") ? "c-hero" : "");
        if (!id || seen[id]) return; seen[id] = 1;
        if (id === "deadline") { var d = document.querySelector('[data-cd="d"]'); say("До дедлайну " + (d ? d.textContent : "") + " дн. Не проґав!"); return; }
        if (id === "c-hero") { say("Тут усе про курс. Програму можна отримати нижче"); return; }
        if (tips[id]) say(tips[id]);
      });
    }, { threshold: 0.35 });
    document.querySelectorAll("main section").forEach(function (s) { io.observe(s); });
  }
  /* час від часу Інжик сам щось каже */
  var jokes = [
    "Я на 100% з металу і на 0% з нудьги",
    "Чому інженери не сваряться? Вони шукають компроміс у допусках",
    "Мій улюблений напій — машинне мастило. Жартую, кава ☕",
    "Спробував скласти IKEA без інструкції. Тепер я табуретка",
    "Мама казала: не стирчи в екрані. Але я ж і є екран",
    "Паяльник — найкращий друг інженера. А ще Ctrl+Z",
    "У мене дві швидкості: «думаю» і «вже зробив»",
    "Креслю план на день: прокинутися, надихнути ліцей, зарядитися 🔋",
    "Колись я був просто квадратиком. Тепер — квадратик з мрією",
    "3D-принтер надрукував мені друга. Він трохи пластиковий",
    "Не баг, а фіча! (ง'̀-'́)ง",
    "Мій код компілюється з першого разу. Іноді. Раз на рік",
    "Фізика каже, що я не мушу бігати. Але мені весело!",
    "Якщо щось не працює — перевір, чи увімкнено в розетку",
    "Ти ще тут? Круто! Інженери — терплячі люди",
    "Тихо… я обчислюю сенс життя. Поки що виходить 42",
    "Підморгую тобі на 50 Гц ;)",
    "Мене зібрали з любові, болтів і одного синього дроту"
  ];
  var jq = jokes.slice().sort(function () { return Math.random() - 0.5; }), ji = 0;
  (function nextJoke() {
    setTimeout(function () {
      if (!off && !document.hidden && !el.classList.contains("talk") && Date.now() - lastSay > 12000) {
        if (ji >= jq.length) ji = 0;
        el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop");
        say(jq[ji++], 5200);
      }
      nextJoke();
    }, 25000 + Math.random() * 20000);
  })();
})();
