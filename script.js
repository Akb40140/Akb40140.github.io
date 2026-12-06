// Small enhancements only; the page works fully without this file.
(function () {
  var nav = document.getElementById('site-nav');
  var btn = document.querySelector('.menu-btn');

  // Mobile menu
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    return;
  }

  // Highlight the nav link for the section in view
  var links = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  var sections = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('active'); a.removeAttribute('aria-current'); });
      var a = byId[entry.target.id];
      if (a) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(function (s) { spy.observe(s); });

  // Gentle scroll-in (CSS skips the animation when reduced motion is on)
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('in'); reveal.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { reveal.observe(el); });
})();

// Night Lab visuals: pointer glow on panels + a quiet node network in the hero.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Glow that follows the pointer (mouse/trackpad only)
  if (window.matchMedia('(hover: hover)').matches) {
    var SEL = '.card, .contact-card, .acad-card, .growth, .quote, .roadmap li, .courses li, .lab-diagram, .path';
    var pending = null, last = null;
    document.addEventListener('pointermove', function (e) {
      last = e;
      if (pending) return;
      pending = requestAnimationFrame(function () {
        pending = null;
        var el = last.target.closest && last.target.closest(SEL);
        if (!el) return;
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (last.clientX - r.left) + 'px');
        el.style.setProperty('--my', (last.clientY - r.top) + 'px');
      });
    }, { passive: true });
  }

  // Hero network: ~40 drifting nodes, capped at 30fps, paused when not visible
  var hero = document.querySelector('.hero');
  if (reduce || !hero || !window.HTMLCanvasElement) return;
  var c = document.createElement('canvas');
  c.className = 'hero-net';
  c.setAttribute('aria-hidden', 'true');
  hero.prepend(c);
  var ctx = c.getContext('2d');
  if (!ctx) return;

  var w = 0, h = 0, dpr = 1, nodes = [], visible = true, raf = 0, lastT = 0;
  var LINK = 140;
  function color() {
    var rgb = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '45 212 191';
    return rgb.split(/\s+/).join(',');
  }
  var rgb = color();

  function resize() {
    var r = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = r.width; h = r.height;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = w < 600 ? 16 : 40;
    nodes = [];
    for (var i = 0; i < n; i++) {
      nodes.push({ x: Math.random() * w, y: Math.random() * h,
                   vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 });
    }
  }

  function frame(t) {
    raf = 0;
    if (!visible || document.hidden) return;
    raf = requestAnimationFrame(frame);
    if (t - lastT < 33) return; // ~30fps
    lastT = t;
    ctx.clearRect(0, 0, w, h);
    var i, j, a, b, dx, dy, d;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;
    }
    ctx.lineWidth = 1;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      for (j = i + 1; j < nodes.length; j++) {
        b = nodes[j]; dx = a.x - b.x; dy = a.y - b.y; d = dx * dx + dy * dy;
        if (d < LINK * LINK) {
          ctx.strokeStyle = 'rgba(' + rgb + ',' + (0.22 * (1 - Math.sqrt(d) / LINK)).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    ctx.fillStyle = 'rgba(' + rgb + ',.7)';
    for (i = 0; i < nodes.length; i++) {
      ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, 1.6, 0, 6.283); ctx.fill();
    }
  }
  function start() { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); }

  resize();
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(resize, 200); });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { rgb = color(); });
  document.addEventListener('visibilitychange', start);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; start(); }).observe(hero);
  }
  start();
})();
