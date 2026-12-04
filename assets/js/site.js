// DF Team — progressive enhancement only. Every page works without this file.
// 1) theme toggle  2) mobile menu  3) project filter
(() => {
  'use strict';
  const root = document.documentElement;

  // ---- Theme toggle (the initial theme is set by an inline script in <head> to avoid a flash) ----
  const toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    const current = () =>
      root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const sync = () => toggle.setAttribute('aria-pressed', String(current() === 'dark'));
    sync();
    toggle.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch { /* storage may be blocked */ }
      sync();
    });
  }

  // ---- Mobile menu ----
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => setOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        menuBtn.focus();
      }
    });
  }

  // ---- Project filter (the full list is in the HTML; this only hides rows) ----
  const filterBar = document.querySelector('[data-filter]');
  const list = document.querySelector('[data-filter-list]');
  if (filterBar && list) {
    const rows = [...list.querySelectorAll('[data-domain]')];
    const buttons = [...filterBar.querySelectorAll('button[data-value]')];
    const status = document.querySelector('[data-filter-status]');
    const empty = document.querySelector('[data-filter-empty]');
    const template = status ? status.dataset.template : '';

    const apply = (value, push) => {
      let shown = 0;
      for (const row of rows) {
        const match = value === 'all' || row.dataset.domain === value;
        row.hidden = !match;
        if (match) shown++;
      }
      for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.value === value));
      if (status) status.textContent = template.replace('{n}', String(shown));
      if (empty) empty.hidden = shown !== 0;
      if (push) {
        const url = new URL(location.href);
        if (value === 'all') url.searchParams.delete('domain');
        else url.searchParams.set('domain', value);
        history.replaceState(null, '', url);
      }
    };

    filterBar.hidden = false;
    for (const b of buttons) b.addEventListener('click', () => apply(b.dataset.value, true));
    const reset = document.querySelector('[data-filter-reset]');
    if (reset) reset.addEventListener('click', () => apply('all', true));

    const initial = new URLSearchParams(location.search).get('domain');
    apply(buttons.some((b) => b.dataset.value === initial) ? initial : 'all', false);
  }
})();
