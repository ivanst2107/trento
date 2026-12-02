import { initI18n } from './i18n.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

// ---- Language -----------------------------------------------------------------
const i18n = initI18n();

// ---- Navigation ---------------------------------------------------------------
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');

function updateNav() {
  nav.classList.toggle('is-scrolled', window.scrollY > 12);
}

function closeMenu() {
  nav.classList.remove('is-open');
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
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
  );
  revealNodes.forEach((el) => observer.observe(el));
} else {
  revealNodes.forEach((el) => el.classList.add('is-visible'));
}

// ---- Subtle scroll-linked depth on hero panel ---------------------------------
const stage = document.querySelector('[data-parallax]');
if (stage && !reducedMotion) {
  let ticking = false;
  const syncParallax = () => {
    ticking = false;
    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const progress = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.55) / vh));
    const translateY = progress * 14;
    const scale = 1 - Math.abs(progress) * 0.022;
    stage.style.setProperty('--py', `${translateY.toFixed(2)}px`);
    stage.style.setProperty('--ps', scale.toFixed(4));
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(syncParallax);
      }
    },
    { passive: true },
  );
  syncParallax();
}

// ---- Calm cyclic highlight on hero flow ---------------------------------------
const flowItems = [...document.querySelectorAll('#heroFlow .flow__item')];
if (flowItems.length > 1 && !reducedMotion) {
  let activeIndex = 0;
  let paused = false;
  const setFlowActive = (index) => {
    activeIndex = index;
    flowItems.forEach((item, i) => item.classList.toggle('is-active', i === index));
  };

  flowItems.forEach((item, i) => {
    item.addEventListener('pointerenter', () => {
      paused = true;
      setFlowActive(i);
    });
    item.addEventListener('pointerleave', () => {
      paused = false;
    });
  });

  setInterval(() => {
    if (!paused && !document.hidden) {
      setFlowActive((activeIndex + 1) % flowItems.length);
    }
  }, 3200);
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
