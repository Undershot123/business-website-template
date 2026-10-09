/*
 * Navigation behavior. Lives in a dedicated module (imported by Nav.astro and
 * bundled to an external file) — no inline onclick attributes, no <script>
 * mixed into markup, per the project's script-hygiene standard.
 *
 * Two independent behaviors, both driven by data-* hooks so the markup owns
 * structure and this file owns behavior:
 *   1. Mobile menu toggle  ([data-nav-toggle] controls [data-nav-menu])
 *   2. Services dropdown    ([data-dropdown-toggle] controls its sibling menu)
 * Both keep aria-expanded in sync so assistive tech and CSS see the same state.
 */

const DESKTOP = window.matchMedia('(min-width: 48rem)');

function setExpanded(toggle: HTMLElement, open: boolean): void {
  toggle.setAttribute('aria-expanded', String(open));
}

function initMobileMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-nav-menu]');
  if (!toggle || !menu) return;

  const close = () => {
    menu.dataset.open = 'false';
    setExpanded(toggle, false);
  };
  const open = () => {
    menu.dataset.open = 'true';
    setExpanded(toggle, true);
  };

  toggle.addEventListener('click', () => {
    (menu.dataset.open === 'true' ? close : open)();
  });

  // Close after following an in-menu link, and on Escape.
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  // Reset to the desktop layout's resting state when crossing the breakpoint.
  DESKTOP.addEventListener('change', close);
}

function initDropdowns(): void {
  const toggles = document.querySelectorAll<HTMLButtonElement>('[data-dropdown-toggle]');

  toggles.forEach((toggle) => {
    const dropdown = toggle.closest<HTMLElement>('[data-dropdown]');
    const menu = dropdown?.querySelector<HTMLElement>('[data-dropdown-menu]');
    if (!dropdown || !menu) return;

    const close = () => {
      dropdown.dataset.open = 'false';
      setExpanded(toggle, false);
    };
    const toggleOpen = () => {
      const next = dropdown.dataset.open !== 'true';
      dropdown.dataset.open = String(next);
      setExpanded(toggle, next);
    };

    toggle.addEventListener('click', toggleOpen);

    // Close when focus/clicks leave the dropdown, or on Escape.
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target as Node)) close();
    });
    dropdown.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        close();
        toggle.focus();
      }
    });
  });
}

initMobileMenu();
initDropdowns();
