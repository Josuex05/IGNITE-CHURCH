(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  root.classList.add('js');

  // typewriter: split text into typed part + hidden remainder (keeps layout stable)
  document.querySelectorAll('.type').forEach(function (el) {
    var t = el.textContent; el.setAttribute('aria-label', t);
    el.innerHTML = '<span class="t-on" aria-hidden="true"></span><span class="t-off" aria-hidden="true"></span>';
    el.firstChild.textContent = ''; el.lastChild.textContent = t; el._t = t;
  });
  function type(el) {
    if (el._started) return; el._started = true;
    var on = el.firstChild, off = el.lastChild, t = el._t, i = 0;
    var cur = document.createElement('span'); cur.className = 'tcursor'; el.insertBefore(cur, off);
    var speed = t.length > 60 ? 16 : 34;
    (function step() {
      i++; on.textContent = t.slice(0, i); off.textContent = t.slice(i);
      if (i < t.length) setTimeout(step, speed); else setTimeout(function () { cur.remove(); }, 900);
    })();
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      if (el.classList.contains('pop')) el.classList.add('in');
      else type(el);
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('.pop').forEach(function (el) { io.observe(el); });
  // type headings then paragraphs in order within each block
  document.querySelectorAll('.oc-text').forEach(function (blk) {
    var els = blk.querySelectorAll('.type'), obs = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; obs.disconnect();
      var k = 0; (function next() { if (k >= els.length) return; var e = els[k++]; type(e); setTimeout(next, e._t.length * (e._t.length > 60 ? 16 : 34) + 150); })();
    }, { threshold: 0.3 });
    obs.observe(blk);
  });
})();
