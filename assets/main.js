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
