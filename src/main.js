import { initI18n } from './i18n.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

// ---- Language -----------------------------------------------------------------
const i18n = initI18n();

// ---- Navigation ---------------------------------------------------------------
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');

function updateNav() {
  nav?.classList.toggle('is-scrolled', window.scrollY > 12);
}

function closeMenu() {
  nav?.classList.remove('is-open');
  burger?.setAttribute('aria-expanded', 'false');
}

burger?.addEventListener('click', () => {
  const open = !nav.classList.contains('is-open');
  nav.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('#navLinks a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// ---- Scroll reveals -----------------------------------------------------------
const revealNodes = [...document.querySelectorAll('.reveal')];
if (!reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -32px 0px' },
  );
  revealNodes.forEach((el) => observer.observe(el));
} else {
  revealNodes.forEach((el) => el.classList.add('is-visible'));
}

// ---- Copy contact email -------------------------------------------------------
const copyBtn = document.getElementById('copyEmail');
if (copyBtn) {
  let resetTimer = null;
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || 'contacto@trentosolutions.com';
    const isEn = i18n.current() === 'en';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = isEn ? 'Copied ✓' : 'Copiado ✓';
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.textContent = i18n.current() === 'en' ? 'Copy email' : 'Copiar correo';
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}
