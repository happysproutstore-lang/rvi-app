// Kucuk site davranislari (kutuphane yok):
//  - "hareketi azalt" acik kullanicida tanitim videosu durur, kapak gorseli kalir
//  - video ekran disindayken durur (pil/CPU), gorunurken oynar
(function () {
  var videolar = document.querySelectorAll('video[data-yuva]');
  if (!videolar.length) return;
  var azalt = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  function oynat(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  Array.prototype.forEach.call(videolar, function (v) {
    if (azalt && azalt.matches) { v.removeAttribute('autoplay'); v.pause(); return; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (g) {
        g.forEach(function (x) { if (x.isIntersecting) oynat(v); else v.pause(); });
      }, { threshold: 0.15 }).observe(v);
    }
  });
})();
