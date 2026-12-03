document.getElementById("copy-phone").addEventListener("click", function () {
  var btn = this, el = document.getElementById("phone");
  function sel() { var r = document.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  function done(ok) { btn.textContent = ok ? "[ скопійовано ]" : "[ номер виділено ]"; setTimeout(function () { btn.textContent = "[ скопіювати ]"; }, 1800); }
  try { navigator.clipboard.writeText(el.textContent).then(function () { done(true); }, function () { sel(); done(false); }); }
  catch (e) { sel(); done(false); }
});
