// TRS Logistics — site-script
(function () {
  var body = document.body;
  var header = document.querySelector('.header');
  var toggle = document.querySelector('.nav-toggle');

  // Mobiel menu
  function setMenu(open) {
    body.classList.toggle('nav-open', open);
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    body.style.overflow = open ? 'hidden' : '';
  }
  if (toggle) {
    toggle.addEventListener('click', function () { setMenu(!body.classList.contains('nav-open')); });
    document.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 960) setMenu(false); });
  }

  // Header bij scrollen
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 20); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll-animaties
  var reveal = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Tellers
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduce) { el.textContent = target; return; }
    var start = null, dur = 1800;
    function tick(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(tick);
    }
    el.textContent = '0';
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { count(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-count]').forEach(function (el) { co.observe(el); });
  }

  // Formulieren vooraf invullen via de URL (?dienst=, ?functie=, ?laad=, ?los=)
  var params = new URLSearchParams(window.location.search);
  function pick(selector, value) {
    var el = document.querySelector(selector);
    if (!el || !value) return;
    if (el.tagName === 'SELECT') {
      Array.prototype.forEach.call(el.options, function (o) { if (o.value === value) el.value = value; });
    } else { el.value = value; }
  }
  pick('select[name="type_zending"]', params.get('dienst'));
  pick('select[name="functie"]', params.get('functie'));
  pick('input[name="laadlocatie"]', params.get('laad'));
  pick('input[name="loslocatie"]', params.get('los'));

  // Titel woord voor woord
  document.querySelectorAll('.split-words').forEach(function (h) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var sp = document.createElement('span'); sp.className = 'w'; sp.textContent = part;
            sp.style.animationDelay = (0.08 * i++) + 's'; frag.appendChild(sp);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') { walk(n); }
      });
    })(h);
  });

  // Scrollvoortgang + subtiele parallax in de hero
  var bar = document.querySelector('.progress');
  var heroImg = document.querySelector('.hero__media img');
  var ticking = false;
  function onFrame() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    if (heroImg && !reduce && window.innerWidth > 600 && y < window.innerHeight) heroImg.style.transform = 'translate3d(0,' + (y * 0.18) + 'px,0) scale(1.02)';
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } }, { passive: true });
  onFrame();

  // Spotlight volgt de muis
  document.querySelectorAll('.tile, .card, .process__step').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Statslijn
  var stats = document.querySelector('.stats');
  if (stats && 'IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { stats.classList.add('is-visible'); so.disconnect(); } }, { threshold: 0.4 });
    so.observe(stats);
  }

  // Jaartal
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
