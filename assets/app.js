(function () {
  var KEY = 'pf.lang';

  function apply(lang) {
    var d = document.documentElement;
    d.setAttribute('lang', lang);
    d.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    var btns = document.querySelectorAll('.lang button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved === 'en' ? 'en' : 'ar');

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.lang button') : null;
    if (!b) return;
    var lang = b.getAttribute('data-lang');
    apply(lang);
    try { localStorage.setItem(KEY, lang); } catch (err) {}
  });

  document.documentElement.classList.add('js');

  var els = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    for (var i = 0; i < els.length; i++) io.observe(els[i]);
  } else {
    for (var j = 0; j < els.length; j++) els[j].classList.add('in');
  }
})();

(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vids = document.querySelectorAll('.gal-vid');
  for (var i = 0; i < vids.length; i++) {
    (function (v) {
      var row = v.closest('.gal');
      if (!row) return;
      function play() { if (reduce) return; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      function stop() { try { v.pause(); v.currentTime = 0; } catch (e) {} }
      row.addEventListener('mouseenter', play);
      row.addEventListener('mouseleave', stop);
      row.addEventListener('focusin', play);
      row.addEventListener('focusout', stop);
    })(vids[i]);
  }
})();
