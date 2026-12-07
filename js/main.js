/* TRiADiC Intelligence Labs — interactions */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* Mobile nav */
const toggle = $('#navToggle');
const links = $('#navLinks');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* Scroll reveals + FTK dash animation */
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
$$('[data-reveal], .ftk').forEach((el) => io.observe(el));

/* Scroll-spy — highlights current section in nav */
const navAnchors = $$('.nav__links a[href^="#"]');
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = '#' + entry.target.id;
      navAnchors.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
$$('main section[id]').forEach((section) => spy.observe(section));

/* Back to top */
const toTop = $('#toTop');
if (toTop) {
  addEventListener('scroll', () => toTop.classList.toggle('is-visible', scrollY > 600), { passive: true });
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
}

/* Missing images → dashed triangle placeholder instead of broken icon */
$$('.media-frame img').forEach((img) => {
  const fail = () => img.closest('.media-frame')?.classList.add('is-missing');
  if (img.complete && img.naturalWidth === 0) fail();
  img.addEventListener('error', fail);
});