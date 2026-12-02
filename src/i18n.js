// Spanish is the source language in index.html; only English strings live here.
const EN = {
  'nav.services': 'Services',
  'nav.process': 'Process',
  'nav.contact': 'Contact',

  'hero.title': 'Your accounting,<br /><span class="muted">on autopilot.</span>',
  'hero.lead': 'We automate reconciliations, month-end close, and financial reporting for mid-size companies.',
  'hero.cta1': 'Get in touch',
  'hero.cta2': 'See what we automate',

  'panel.label': 'Finance operations',
  'panel.status': 'Automated',
  'panel.r1.t': 'Banks & e-invoices',
  'panel.r1.d': 'Reconciled automatically against purchase orders and bills',
  'panel.r1.s': 'Done',
  'panel.r2.t': 'ERP journal entries',
  'panel.r2.d': 'Posted in Odoo or SAP without manual data entry',
  'panel.r2.s': 'Connected',
  'panel.r3.t': 'Close & dashboards',
  'panel.r3.d': 'Clear exceptions and executive reports up to date',
  'panel.r3.s': 'Live',

  'sv.kicker': 'Services',
  'sv.title': 'Less manual work.<br /><span class="muted">More clarity.</span>',
  'sv.c1.t': 'Python & RPA',
  'sv.c1.d': 'We reconcile banks, e-invoices, and bills automatically to remove manual entry.',
  'sv.c2.t': 'ERP integration',
  'sv.c2.d': 'We connect Odoo or SAP with banks and external systems in one traceable flow.',
  'sv.c3.t': 'Executive dashboards',
  'sv.c3.d': 'Liquidity, spend, and margins updated in real time, without waiting for close.',
  'sv.c4.t': 'Accounting close',
  'sv.c4.d': 'Automated approvals and controls to close faster and with fewer errors.',
  'sv.note': 'We also support FP&A, cash flow forecasting, and controllership.',

  'pr.kicker': 'Process',
  'pr.title': 'From chaos to control,<br /><span class="muted">in three steps.</span>',
  'pr.s1.t': 'Diagnosis',
  'pr.s1.d': 'We map your current workflows and locate where the most time is lost.',
  'pr.s2.t': 'Automation',
  'pr.s2.d': 'We connect banks, ERP, and e-invoices with clear rules tested on your real data.',
  'pr.s3.t': 'Operation',
  'pr.s3.d': 'Your team reviews only exceptions and decides with up-to-date numbers.',

  'wy.1': 'Finance and engineering in one team.',
  'wy.2': 'Enterprise practices, without the complexity.',
  'wy.3': 'Built for mid-size companies.',

  'ct.title': 'Let’s automate your operations.',
  'ct.lead': 'Tell us which process takes up most of your time and we’ll get back to you soon.',
  'ct.copy': 'Copy email',

  'ft.city': 'Mexico City',
  'ft.privacy': 'Privacy Notice (Spanish)',

  'aria.nav': 'Main navigation',
  'aria.menu': 'Open menu',
  'aria.stage': 'Finance automation overview',
};

const META = {
  es: {
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content || '',
  },
  en: {
    title: 'Trento Solutions — Finance & Accounting Automation',
    description: 'We automate reconciliations, month-end close, ERP integration, and financial reporting for mid-size companies.',
  },
};

const KEY = 'trento_lang';

function stored() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

function remember(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* storage unavailable */ }
}

export function initI18n(onChange = () => {}) {
  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const ariaNodes = [...document.querySelectorAll('[data-i18n-aria]')];
  const ES = {
    ...Object.fromEntries(nodes.map((n) => [n.dataset.i18n, n.innerHTML])),
    ...Object.fromEntries(ariaNodes.map((n) => [n.dataset.i18nAria, n.getAttribute('aria-label') || ''])),
  };
  const dict = { es: ES, en: EN };
  const buttons = document.querySelectorAll('[data-lang]');

  function apply(lang, notify = true) {
    nodes.forEach((n) => {
      const value = dict[lang][n.dataset.i18n];
      if (value !== undefined) n.innerHTML = value;
    });
    ariaNodes.forEach((n) => {
      const value = dict[lang][n.dataset.i18nAria];
      if (value !== undefined) n.setAttribute('aria-label', value);
    });
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', META[lang].description);
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    remember(lang);
    if (notify) onChange(lang);
  }

  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.lang)));

  const browserLang = navigator.language?.toLowerCase() || '';
  const initial = stored() || (browserLang.startsWith('en') ? 'en' : 'es');
  if (initial !== 'es') apply(initial, false);

  return { current: () => document.documentElement.lang };
}
