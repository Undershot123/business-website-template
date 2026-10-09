/**
 * Portable reorder dev-tool — rearrange the items of any list on the page, preview
 * the result live, and copy the new order out to paste into your project's config.
 * Framework-agnostic and self-contained (injects its own markup + styles):
 *   import { initReorderTools } from './reorder-tools.js';
 *   import { reorderConfig } from './reorder.config.js';
 *   initReorderTools(reorderConfig);
 * The working order is a PREVIEW: it lives in localStorage and moves DOM nodes in
 * this browser only. Nothing is permanent until the copied order is pasted into
 * the host project and that project sorts by it (see sort-by-order.js).
 * Ship it behind a dev-only guard (e.g. import.meta.env.DEV).
 */
export function initReorderTools(config = {}) {
  if (typeof document === 'undefined' || window.__reorderToolsInit) return null;

  const {
    storageKey = 'dev-reorder',
    side = 'left', // 'left' | 'right' — the theme tool sits bottom-right
    lists = [],
  } = config;

  const DEFAULT_ID_ATTR = 'data-reorder-id';
  const warn = (msg) => console.warn(`[reorder-tools] ${msg}`);

  const load = () => { try { return JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { return {}; } };
  const save = (s) => { try { localStorage.setItem(storageKey, JSON.stringify(s)); } catch {} };
  const state = load(); // { [listName]: [id, id, ...] }

  const sameOrder = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

  // Ids in `order` come first, in that order; ids it doesn't mention keep their
  // existing relative order after them. Ids in `order` that no longer exist are dropped.
  const mergeOrder = (ids, order) => {
    const known = new Set(ids);
    const listed = order.filter((id) => known.has(id));
    const seen = new Set(listed);
    return [...listed, ...ids.filter((id) => !seen.has(id))];
  };

  const readId = (el, id) => {
    if (typeof id === 'function') return id(el);
    return el.getAttribute(id || DEFAULT_ID_ATTR) || el.id || '';
  };
  const readLabel = (el, label, id) => {
    const text = typeof label === 'function' ? label(el) : '';
    return (text || id).trim();
  };

  // ---- Resolve the configured lists against this page ----
  const active = [];
  lists.forEach((list) => {
    const { name, container: containerSel, item = ':scope > *' } = list;
    if (!name || !containerSel) { warn('each list needs a "name" and a "container" selector; skipped one.'); return; }
    const container = document.querySelector(containerSel);
    if (!container) return; // this page doesn't have the list — not an error

    const byId = new Map();
    Array.from(container.querySelectorAll(item)).forEach((el) => {
      const id = String(readId(el, list.id) || '');
      if (!id) { warn(`"${name}": an item has no id and can't be reordered. Give it ${DEFAULT_ID_ATTR}="…" or set "id" in the config.`); return; }
      if (byId.has(id)) { warn(`"${name}": duplicate id "${id}"; only the first item with it is reorderable.`); return; }
      if (el.parentNode !== container) { warn(`"${name}": item "${id}" is not a direct child of the container; skipped.`); return; }
      byId.set(id, el);
    });
    if (byId.size < 2) return; // nothing to reorder

    const original = Array.from(byId.keys());
    active.push({
      name,
      container,
      byId,
      original,
      order: mergeOrder(original, Array.isArray(state[name]) ? state[name] : []),
      label: (id) => readLabel(byId.get(id), list.label, id),
      format: typeof list.format === 'function' ? list.format : (ids) => JSON.stringify(ids, null, 2),
    });
  });

  if (!active.length) return null; // no reorderable list on this page: stay out of the way
  window.__reorderToolsInit = true;

  // Move the real DOM nodes so the page shows the working order.
  const applyToPage = (l) => l.order.forEach((id) => l.container.appendChild(l.byId.get(id)));
  active.forEach(applyToPage);

  // ---- Self-contained panel styles (dark, so it reads over any scheme) ----
  const edge = side === 'right' ? 'right' : 'left';
  const style = document.createElement('style');
  style.textContent = `
    .rt-fab{position:fixed;${edge}:16px;bottom:16px;z-index:99999;font:600 13px/1 system-ui,sans-serif;
      background:#1b1b1f;color:#fff;border:1px solid #3a3a40;border-radius:8px;padding:9px 12px;cursor:pointer;
      box-shadow:0 6px 20px rgba(0,0,0,.35)}
    .rt-fab[data-changed="true"]{border-color:#e8a33d}
    .rt-panel{position:fixed;${edge}:16px;bottom:60px;z-index:99999;width:320px;max-width:calc(100vw - 32px);max-height:74vh;
      overflow:auto;background:#1b1b1f;color:#e8e8ea;border:1px solid #3a3a40;border-radius:10px;padding:14px;
      font:400 13px/1.45 system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5);display:none;box-sizing:border-box}
    .rt-panel[data-open="true"]{display:block}
    .rt-panel *{box-sizing:border-box}
    .rt-h{display:flex;align-items:center;justify-content:space-between}
    .rt-h strong{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#a8a8b0}
    .rt-x{background:none;border:0;color:#8f8f97;cursor:pointer;font-size:18px;line-height:1}
    .rt-sec{margin-top:14px}
    .rt-name{display:flex;justify-content:space-between;gap:8px;font-size:10px;letter-spacing:.08em;text-transform:uppercase;
      color:#8f8f97;margin-bottom:5px}
    .rt-name em{font-style:normal;color:#e8a33d;text-transform:none;letter-spacing:0}
    .rt-rows{list-style:none;margin:0;padding:0;display:grid;gap:4px}
    .rt-row{display:flex;align-items:center;gap:6px;padding:5px 6px 5px 8px;background:#26262b;border:1px solid #3a3a40;
      border-radius:6px;cursor:grab}
    .rt-row[data-dragging="true"]{opacity:.45}
    .rt-row[data-over="before"]{box-shadow:0 -2px 0 #fff}
    .rt-row[data-over="after"]{box-shadow:0 2px 0 #fff}
    .rt-n{flex:0 0 auto;min-width:1.4em;color:#8f8f97;font-variant-numeric:tabular-nums;text-align:right}
    .rt-l{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .rt-mv{flex:0 0 auto;width:26px;height:24px;background:#30303a;color:#fff;border:1px solid #3a3a40;border-radius:5px;
      cursor:pointer;font:600 12px/1 system-ui,sans-serif;padding:0}
    .rt-mv:disabled{opacity:.3;cursor:default}
    .rt-out{margin-top:8px;width:100%;min-height:74px;padding:6px 8px;background:#121215;color:#d6d6da;border:1px solid #3a3a40;
      border-radius:6px;font:12px/1.4 ui-monospace,Consolas,monospace;resize:vertical;white-space:pre}
    .rt-actions{display:flex;gap:6px;margin-top:6px}
    .rt-copy,.rt-reset{flex:1 1 0;padding:7px 8px;border-radius:6px;cursor:pointer;font:600 12px system-ui,sans-serif}
    .rt-copy{background:#26262b;color:#fff;border:1px solid #5a5a62}
    .rt-reset{background:#3a2a2a;color:#ffd7d7;border:1px solid #5a3a3a}
    .rt-note{margin:12px 0 0;color:#8f8f97;font-size:11px}
    .rt-fab:focus-visible,.rt-panel button:focus-visible,.rt-out:focus-visible{outline:2px solid #fff;outline-offset:2px}
  `;
  document.head.appendChild(style);

  // ---- Build panel ----
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (className, text, label) => {
    const b = el('button', className, text);
    b.type = 'button';
    if (label) b.setAttribute('aria-label', label);
    return b;
  };

  const fab = button('rt-fab', '⇅ Order');
  const panel = el('div', 'rt-panel');
  panel.setAttribute('data-open', 'false');

  const head = el('div', 'rt-h');
  head.appendChild(el('strong', '', 'Reorder Dev Tools'));
  const close = button('rt-x', '×', 'Close');
  head.appendChild(close);
  panel.appendChild(head);

  const isChanged = (l) => !sameOrder(l.order, l.original);
  const refreshFab = () => fab.setAttribute('data-changed', String(active.some(isChanged)));

  const persist = (l) => {
    if (isChanged(l)) state[l.name] = l.order;
    else delete state[l.name];
    save(state);
  };

  active.forEach((l) => {
    const sec = el('div', 'rt-sec');
    const nameRow = el('div', 'rt-name');
    nameRow.appendChild(el('span', '', l.name));
    const flag = el('em');
    nameRow.appendChild(flag);
    const rows = el('ol', 'rt-rows');
    const out = el('textarea', 'rt-out');
    out.readOnly = true;
    out.spellcheck = false;
    out.setAttribute('aria-label', `${l.name}: order to paste into your config`);
    const actions = el('div', 'rt-actions');
    const copy = button('rt-copy', 'Copy order');
    const reset = button('rt-reset', 'Reset');
    actions.append(copy, reset);
    sec.append(nameRow, rows, out, actions);
    panel.appendChild(sec);

    let dragId = null;
    let focusAfterRender = null; // { id, dir } — keep keyboard focus on the moved row

    const commit = (order) => {
      l.order = order;
      applyToPage(l);
      persist(l);
      render();
      refreshFab();
    };

    const move = (id, toIndex) => {
      const from = l.order.indexOf(id);
      if (from === -1 || toIndex < 0 || toIndex >= l.order.length || toIndex === from) return;
      const next = l.order.slice();
      next.splice(from, 1);
      next.splice(toIndex, 0, id);
      commit(next);
    };

    function render() {
      rows.textContent = '';
      l.order.forEach((id, i) => {
        const row = el('li', 'rt-row');
        row.draggable = true;
        row.dataset.id = id;
        const label = l.label(id);
        row.title = id;
        const up = button('rt-mv', '↑', `Move ${label} up`);
        const down = button('rt-mv', '↓', `Move ${label} down`);
        up.dataset.dir = 'up';
        down.dataset.dir = 'down';
        up.disabled = i === 0;
        down.disabled = i === l.order.length - 1;
        up.addEventListener('click', () => { focusAfterRender = { id, dir: 'up' }; move(id, i - 1); });
        down.addEventListener('click', () => { focusAfterRender = { id, dir: 'down' }; move(id, i + 1); });
        row.append(el('span', 'rt-n', String(i + 1)), el('span', 'rt-l', label), up, down);

        row.addEventListener('dragstart', (e) => {
          dragId = id;
          row.setAttribute('data-dragging', 'true');
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', id);
        });
        row.addEventListener('dragend', () => {
          dragId = null;
          rows.querySelectorAll('.rt-row').forEach((r) => { r.removeAttribute('data-dragging'); r.removeAttribute('data-over'); });
        });
        row.addEventListener('dragover', (e) => {
          if (!dragId || dragId === id) return;
          e.preventDefault();
          const box = row.getBoundingClientRect();
          const where = e.clientY < box.top + box.height / 2 ? 'before' : 'after';
          rows.querySelectorAll('.rt-row').forEach((r) => r.removeAttribute('data-over'));
          row.setAttribute('data-over', where);
        });
        row.addEventListener('drop', (e) => {
          if (!dragId || dragId === id) return;
          e.preventDefault();
          const where = row.getAttribute('data-over') || 'before';
          const without = l.order.filter((x) => x !== dragId);
          const at = without.indexOf(id) + (where === 'after' ? 1 : 0);
          without.splice(at, 0, dragId);
          commit(without);
        });
        rows.appendChild(row);
      });

      out.value = l.format(l.order.slice(), { name: l.name });
      flag.textContent = isChanged(l) ? 'preview differs from page' : '';

      if (focusAfterRender) {
        const { id, dir } = focusAfterRender;
        focusAfterRender = null;
        const row = Array.from(rows.children).find((r) => r.dataset.id === id);
        const same = row && row.querySelector(`.rt-mv[data-dir="${dir}"]`);
        const other = row && row.querySelector(`.rt-mv[data-dir="${dir === 'up' ? 'down' : 'up'}"]`);
        const target = same && !same.disabled ? same : other;
        if (target) target.focus();
      }
    }

    copy.addEventListener('click', async () => {
      const done = (text) => { copy.textContent = text; setTimeout(() => { copy.textContent = 'Copy order'; }, 1600); };
      try {
        await navigator.clipboard.writeText(out.value);
        done('Copied');
      } catch {
        // Clipboard API unavailable (insecure origin or denied): select the text instead.
        out.focus();
        out.select();
        done('Now press Ctrl+C');
      }
    });

    reset.addEventListener('click', () => commit(l.original.slice()));

    render();
    l.render = render;
  });

  panel.appendChild(el('p', 'rt-note', 'Preview only. Paste the copied order into your config, rebuild, then press Reset.'));

  const toggle = (open) => panel.setAttribute('data-open', String(open));
  fab.addEventListener('click', () => toggle(panel.getAttribute('data-open') !== 'true'));
  close.addEventListener('click', () => { toggle(false); fab.focus(); });
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { toggle(false); fab.focus(); } });

  document.body.appendChild(fab);
  document.body.appendChild(panel);
  refreshFab();

  return {
    /** Current working order of a list, by its configured name. */
    getOrder: (name) => { const l = active.find((x) => x.name === name); return l ? l.order.slice() : null; },
  };
}
