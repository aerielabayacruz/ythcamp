// YTH Camp — reveal-on-scroll + footer year

(function () {
  // footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var els = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  function update() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    for (var i = els.length - 1; i >= 0; i--) {
      var r = els[i].getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > 0) {
        els[i].classList.add("visible");
        els.splice(i, 1);
      }
    }
    if (els.length === 0) detach();
  }

  var ticking = false;
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(function () {
        update();
        ticking = false;
      });
    }
  }
  function detach() {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
