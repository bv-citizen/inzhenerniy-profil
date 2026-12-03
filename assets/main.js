(function () {
  var b = document.querySelector(".burger"), m = document.getElementById("main-menu"); if (!b || !m) return;
  function set(o) { b.setAttribute("aria-expanded", o ? "true" : "false"); document.body.classList.toggle("menu-open", o); }
  b.addEventListener("click", function () { set(b.getAttribute("aria-expanded") !== "true"); });
  m.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
})();
(function () {
  var t = document.getElementById("au-track"); if (!t) return;
  document.querySelectorAll(".au-btn").forEach(function (b) {
    b.addEventListener("click", function () { var c = t.querySelector(".au"); var w = c ? c.getBoundingClientRect().width + 16 : 300; t.scrollBy({ left: w * Number(b.dataset.dir), behavior: "smooth" }); });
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
