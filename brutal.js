/*!
 * brutal.js v1.1.0 – optional helpers for brutal.css (MIT)
 * - [data-dismiss] / .b-alert__close  closes its .b-alert
 * - .b-chip[data-filter] inside [data-filter-for="#list"] filters .b-tag[data-cat]
 * - [data-modal-open="#id"] opens a <dialog class="b-modal">, [data-modal-close]
 *   or a click on the backdrop closes it
 * - [data-palette-set="name"] and [data-theme-set="auto|light|dark"] switch
 *   the palette / mode on <html> and remember the choice in localStorage
 */
(() => {
  const root = document.documentElement;
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} },
  };

  // ---- palette + mode -------------------------------------------------
  function apply(attr, value) {
    if (!value || value === 'auto' || value === 'cyan' && attr === 'data-palette') root.removeAttribute(attr);
    else root.setAttribute(attr, value);
  }
  apply('data-palette', store.get('b-palette'));
  apply('data-theme', store.get('b-theme'));

  function syncButtons() {
    const pal = root.getAttribute('data-palette') || 'cyan';
    const thm = root.getAttribute('data-theme') || 'auto';
    document.querySelectorAll('[data-palette-set]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.paletteSet === pal)));
    document.querySelectorAll('[data-theme-set]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.themeSet === thm)));
  }

  // ---- modal ------------------------------------------------------------
  document.addEventListener('click', (e) => {
    const open = e.target.closest('[data-modal-open]');
    if (open) {
      const dlg = document.querySelector(open.dataset.modalOpen);
      if (dlg && typeof dlg.showModal === 'function') { e.preventDefault(); dlg.showModal(); }
      return;
    }
    const close = e.target.closest('[data-modal-close]');
    if (close) { const dlg = close.closest('dialog'); if (dlg) dlg.close(); return; }
    // click on the backdrop = the dialog element itself, outside its body
    if (e.target.matches('dialog.b-modal[open]')) {
      const r = e.target.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) e.target.close();
    }
  });

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-palette-set], [data-theme-set], [data-dismiss], .b-alert__close, .b-chip[data-filter]');
    if (!t) return;

    if (t.dataset.paletteSet) {
      apply('data-palette', t.dataset.paletteSet);
      store.set('b-palette', t.dataset.paletteSet === 'cyan' ? '' : t.dataset.paletteSet);
      syncButtons();
    } else if (t.dataset.themeSet) {
      apply('data-theme', t.dataset.themeSet);
      store.set('b-theme', t.dataset.themeSet === 'auto' ? '' : t.dataset.themeSet);
      syncButtons();
    } else if (t.matches('[data-dismiss], .b-alert__close')) {
      const box = t.closest(t.dataset.dismiss || '.b-alert');
      if (!box) return;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      box.classList.add('is-closing');
      setTimeout(() => box.remove(), reduce ? 0 : 200);
    } else {
      const group = t.closest('[data-filter-for]');
      const list = group && document.querySelector(group.dataset.filterFor);
      if (!list) return;
      group.querySelectorAll('.b-chip').forEach((c) => c.setAttribute('aria-pressed', String(c === t)));
      const f = t.dataset.filter;
      list.querySelectorAll('.b-tag').forEach((tag) =>
        tag.classList.toggle('is-dim', f !== 'all' && tag.dataset.cat !== f));
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', syncButtons);
  else syncButtons();
})();
