// Гортання слайдів презентації уроку на сторінці курсу.
document.querySelectorAll('[data-slides]').forEach(function (box) {
  var track = box.querySelector('.sl-track');
  var slides = track.children;
  var n = box.querySelector('.sl-n b');
  var prev = box.querySelector('.sl-prev');
  var next = box.querySelector('.sl-next');
  function cur() { return Math.round(track.scrollLeft / (slides[0].offsetWidth + 12)); }
  function upd() {
    var i = cur();
    n.textContent = i + 1;
    prev.disabled = i <= 0;
    next.disabled = i >= slides.length - 1;
  }
  function go(d) {
    var i = Math.max(0, Math.min(slides.length - 1, cur() + d));
    track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: 'smooth' });
  }
  prev.addEventListener('click', function () { go(-1); });
  next.addEventListener('click', function () { go(1); });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  var t; track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(upd, 60); }, { passive: true });
  upd();
});
