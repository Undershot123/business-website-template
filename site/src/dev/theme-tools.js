/**
 * Portable UI dev-tools panel — live-override CSS custom properties to explore
 * fonts and color schemes. Framework-agnostic and self-contained (injects its
 * own markup + styles). Drop into ANY project that themes via CSS variables:
 *   import { initThemeTools } from './theme-tools.js';
 *   import { themePresets } from './theme-presets.js';
 *   initThemeTools(themePresets);
 * Overrides are written as inline styles on <html> and persisted to localStorage.
 * Ship it behind a dev-only guard (this project gates it on import.meta.env.DEV).
 */
export function initThemeTools(config = {}) {
  if (typeof document === 'undefined' || window.__themeToolsInit) return;
  window.__themeToolsInit = true;

  const { storageKey = 'dev-theme', fonts = {}, schemes = [] } = config;
  const root = document.documentElement;

  const load = () => { try { return JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { return {}; } };
  const save = (s) => { try { localStorage.setItem(storageKey, JSON.stringify(s)); } catch {} };
  const state = load(); // { scheme, display, body }

  const applyScheme = (name) => {
    const s = schemes.find((x) => x.name === name);
    if (s) Object.entries(s.vars).forEach(([k, v]) => root.style.setProperty(k, v));
  };
  const applyFont = (which, label) => {
    const f = (fonts[which] || []).find((x) => x.label === label);
    if (f) root.style.setProperty(which === 'display' ? '--font-serif' : '--font-sans', f.stack);
  };
  const clearAll = () => {
    schemes.forEach((s) => Object.keys(s.vars).forEach((k) => root.style.removeProperty(k)));
    root.style.removeProperty('--font-serif');
    root.style.removeProperty('--font-sans');
  };

  // Restore persisted selections.
  if (state.scheme) applyScheme(state.scheme);
  if (state.display) applyFont('display', state.display);
  if (state.body) applyFont('body', state.body);

  // ---- Self-contained panel styles (dark, so it reads over any scheme) ----
  const style = document.createElement('style');
  style.textContent = `
    .tt-fab{position:fixed;right:16px;bottom:16px;z-index:99999;font:600 13px/1 system-ui,sans-serif;
      background:#1b1b1f;color:#fff;border:1px solid #3a3a40;border-radius:8px;padding:9px 12px;cursor:pointer;
      box-shadow:0 6px 20px rgba(0,0,0,.35)}
    .tt-panel{position:fixed;right:16px;bottom:60px;z-index:99999;width:290px;max-height:74vh;overflow:auto;
      background:#1b1b1f;color:#e8e8ea;border:1px solid #3a3a40;border-radius:10px;padding:14px;
      font:400 13px/1.45 system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5);display:none}
    .tt-panel[data-open="true"]{display:block}
    .tt-h{display:flex;align-items:center;justify-content:space-between}
    .tt-h strong{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#a8a8b0}
    .tt-x{background:none;border:0;color:#8f8f97;cursor:pointer;font-size:18px;line-height:1}
    .tt-sec{margin-top:14px}
    .tt-sec>label{display:block;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#8f8f97;margin-bottom:5px}
    .tt-panel select{width:100%;padding:6px 8px;background:#26262b;color:#fff;border:1px solid #3a3a40;border-radius:6px;font:inherit}
    .tt-swatches{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
    .tt-sw{display:flex;align-items:center;gap:7px;padding:6px 8px;background:#26262b;border:1px solid #3a3a40;
      border-radius:6px;cursor:pointer;color:#e8e8ea;text-align:left;font-size:12px;font-family:inherit}
    .tt-sw[aria-pressed="true"]{border-color:#fff;background:#30303a}
    .tt-dot{width:14px;height:14px;border-radius:50%;flex:0 0 auto;border:1px solid rgba(255,255,255,.3)}
    .tt-reset{margin-top:14px;width:100%;padding:8px;background:#3a2a2a;color:#ffd7d7;border:1px solid #5a3a3a;
      border-radius:6px;cursor:pointer;font:600 13px system-ui,sans-serif}
  `;
  document.head.appendChild(style);

  // ---- Build panel ----
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'tt-fab';
  fab.textContent = '⚙ Theme';

  const panel = document.createElement('div');
  panel.className = 'tt-panel';
  panel.setAttribute('data-open', 'false');
  panel.innerHTML = `
    <div class="tt-h"><strong>UI Dev Tools</strong><button class="tt-x" type="button" aria-label="Close">×</button></div>
    <div class="tt-sec"><label>Display font</label><select data-tt="display"></select></div>
    <div class="tt-sec"><label>Body font</label><select data-tt="body"></select></div>
    <div class="tt-sec"><label>Color scheme</label><div class="tt-swatches"></div></div>
    <button class="tt-reset" type="button">Reset to defaults</button>
  `;

  ['display', 'body'].forEach((which) => {
    const sel = panel.querySelector(`select[data-tt="${which}"]`);
    (fonts[which] || []).forEach((f) => {
      const o = document.createElement('option');
      o.value = f.label;
      o.textContent = f.label;
      sel.appendChild(o);
    });
    if (state[which]) sel.value = state[which];
    sel.addEventListener('change', () => {
      applyFont(which, sel.value);
      state[which] = sel.value;
      save(state);
    });
  });

  const swWrap = panel.querySelector('.tt-swatches');
  schemes.forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tt-sw';
    b.setAttribute('aria-pressed', String(state.scheme === s.name));
    b.innerHTML = `<span class="tt-dot" style="background:${s.swatch.accent}"></span><span>${s.name}</span>`;
    b.addEventListener('click', () => {
      applyScheme(s.name);
      state.scheme = s.name;
      save(state);
      swWrap.querySelectorAll('.tt-sw').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
    });
    swWrap.appendChild(b);
  });

  panel.querySelector('.tt-reset').addEventListener('click', () => {
    clearAll();
    for (const k of Object.keys(state)) delete state[k];
    save(state);
    panel.querySelectorAll('select').forEach((sel) => (sel.selectedIndex = 0));
    swWrap.querySelectorAll('.tt-sw').forEach((x) => x.setAttribute('aria-pressed', 'false'));
  });

  const toggle = (open) => panel.setAttribute('data-open', String(open));
  fab.addEventListener('click', () => toggle(panel.getAttribute('data-open') !== 'true'));
  panel.querySelector('.tt-x').addEventListener('click', () => toggle(false));

  document.body.appendChild(fab);
  document.body.appendChild(panel);
}
