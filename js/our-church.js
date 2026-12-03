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

// "keep scrolling" bubble
(function () {
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'scroll-bubble'; b.setAttribute('aria-label', 'Keep scrolling');
  b.innerHTML = '<span>Keep scrolling</span><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(b);
  function upd() {
    var left = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
    b.classList.toggle('show', left > 160);
  }
  b.addEventListener('click', function () {
    window.scrollBy({ top: window.innerHeight * 0.8, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  window.addEventListener('scroll', upd, { passive: true });
  window.addEventListener('resize', upd);
  setTimeout(upd, 400);
})();
