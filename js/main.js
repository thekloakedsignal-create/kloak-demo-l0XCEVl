// Add .js flag so reveal animations only apply when JS is available
document.documentElement.classList.add('js');

// Missing images -> dashed triangle placeholder instead of broken-image icon
document.querySelectorAll('.media-frame img').forEach(function (img) {
  function fail() { img.closest('.media-frame').classList.add('is-missing'); }
  img.addEventListener('error', fail);
  if (img.complete && img.naturalWidth === 0) fail();
});

// Mobile nav
var toggle = document.getElementById('navToggle');
var links = document.getElementById('navLinks');
if (toggle && links) {
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scrollspy
var navAnchors = document.querySelectorAll('#navLinks a[href^="#"]');
var spy = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      navAnchors.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

// Scroll reveal
var reveal = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      reveal.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('[data-reveal]').forEach(function (el) { reveal.observe(el); });

// Back to top
var toTop = document.getElementById('toTop');
if (toTop) {
  window.addEventListener('scroll', function () {
    toTop.classList.toggle('visible', window.scrollY > 700);
  }, { passive: true });
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}