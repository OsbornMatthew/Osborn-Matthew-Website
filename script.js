// ---- nav scroll state + mobile toggle ----
const nav = document.querySelector('.site-nav');
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
}, { passive: true });

if (toggle) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    nav.classList.toggle('menu-open', links.classList.contains('open'));
    toggle.setAttribute('aria-expanded', links.classList.contains('open'));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    nav.classList.remove('menu-open');
  }));
}

// ---- scroll reveal ----
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.16, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach((el, i) => {
  el.style.setProperty('--i', i % 6);
  io.observe(el);
});

// ---- footer year ----
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
