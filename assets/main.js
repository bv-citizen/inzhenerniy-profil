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
