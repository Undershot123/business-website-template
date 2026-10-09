/*
 * Legal-modal behavior. Dedicated module (imported by LegalModals.astro and
 * bundled to an external file) — no inline handlers, per the script-hygiene
 * standard shared with contact-form.ts / nav.ts.
 *
 * Footer buttons carry data-legal-open="<slug>"; each opens the matching
 * <dialog id="legal-<slug>"> via the native modal API. Close is handled by any
 * [data-legal-close] control, a click on the backdrop, and Esc (native).
 */

const openers = document.querySelectorAll<HTMLButtonElement>('[data-legal-open]');

openers.forEach((btn) => {
  const slug = btn.dataset.legalOpen;
  if (!slug) return;
  const dialog = document.getElementById(`legal-${slug}`);
  if (!(dialog instanceof HTMLDialogElement)) return;

  btn.addEventListener('click', () => {
    dialog.showModal();
  });

  // Close on any element flagged as a close control (e.g. the × button).
  dialog.querySelectorAll<HTMLElement>('[data-legal-close]').forEach((el) => {
    el.addEventListener('click', () => dialog.close());
  });

  // Backdrop click: the dialog element itself fills the viewport behind the
  // content card, so a click landing directly on it (not the card) closes.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
});
