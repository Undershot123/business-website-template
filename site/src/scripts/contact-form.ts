/*
 * Contact-form behavior. Dedicated module (imported by ContactForm.astro and
 * bundled to an external file) — no inline handlers, per the script-hygiene
 * standard shared with nav.ts.
 *
 * The markup owns structure and delivery config (via data-* hooks); this file
 * owns validation + submission. Two delivery modes, chosen by data-mode:
 *   - mailto:    build a clean mailto: and open the visitor's email app (default)
 *   - web3forms: POST to Web3Forms so the message lands in the inbox in-page
 * The form is progressively enhanced: without JS it still submits via its native
 * mailto: action; with JS we intercept for validation and a tidier payload.
 */

type Fields = 'name' | 'email' | 'phone' | 'message';

const form = document.querySelector<HTMLFormElement>('[data-contact-form]');

if (form) {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const mode = form.dataset.mode === 'web3forms' ? 'web3forms' : 'mailto';
  const recipient = form.dataset.email ?? '';
  const subjectBase = form.dataset.subject ?? 'New inquiry from the website';
  const accessKey = form.dataset.accessKey ?? '';

  const control = (name: Fields) =>
    form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`);
  const errorSlot = (name: Fields) =>
    form.querySelector<HTMLElement>(`#err-${name}`);

  const setError = (name: Fields, message: string): void => {
    const el = control(name);
    const slot = errorSlot(name);
    if (el) el.setAttribute('aria-invalid', 'true');
    if (slot) slot.textContent = message;
  };
  const clearError = (name: Fields): void => {
    const el = control(name);
    const slot = errorSlot(name);
    if (el) el.removeAttribute('aria-invalid');
    if (slot) slot.textContent = '';
  };

  const setStatus = (message: string, tone: 'info' | 'error' | 'success' = 'info'): void => {
    if (!status) return;
    status.textContent = message;
    status.dataset.tone = tone;
  };

  // Returns the field names that failed, in DOM order, so we can focus the first.
  const validate = (): Fields[] => {
    const failed: Fields[] = [];

    const name = control('name');
    if (!name?.value.trim()) {
      setError('name', 'Please enter your name.');
      failed.push('name');
    } else clearError('name');

    const email = control('email') as HTMLInputElement | null;
    if (!email?.value.trim()) {
      setError('email', 'Please enter your email address.');
      failed.push('email');
    } else if (email.validity.typeMismatch) {
      setError('email', 'Please enter a valid email address.');
      failed.push('email');
    } else clearError('email');

    // Phone is optional — only validated when the visitor actually typed something.
    const phone = control('phone');
    if (phone?.value.trim() && !/^[0-9+()\-.\s]{7,}$/.test(phone.value.trim())) {
      setError('phone', 'Please enter a valid phone number, or leave it blank.');
      failed.push('phone');
    } else clearError('phone');

    const message = control('message');
    if (!message?.value.trim()) {
      setError('message', 'Please add a short message so we know what it’s about.');
      failed.push('message');
    } else clearError('message');

    return failed;
  };

  const values = () => ({
    name: control('name')?.value.trim() ?? '',
    email: control('email')?.value.trim() ?? '',
    phone: control('phone')?.value.trim() ?? '',
    message: control('message')?.value.trim() ?? '',
  });

  const deliverByMailto = (): void => {
    const v = values();
    const subject = `${subjectBase} — ${v.name}`;
    const body = [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone || '—'}`,
      '',
      v.message,
    ].join('\n');
    const url = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // mailto has no success/failure callback, and a visitor with no mail app
    // configured would otherwise see nothing happen — name the direct email so
    // the worst case self-recovers.
    setStatus(`Opening your email app… If nothing happens, email us directly at ${recipient}.`, 'info');
    window.location.href = url;
  };

  const deliverByWeb3Forms = async (): Promise<void> => {
    const v = values();
    setStatus('Sending…', 'info');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `${subjectBase} — ${v.name}`,
          from_name: v.name,
          replyto: v.email,
          name: v.name,
          email: v.email,
          phone: v.phone,
          message: v.message,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('Thanks — your message has been sent. We’ll be in touch soon.', 'success');
    } catch {
      setStatus(
        `Sorry, something went wrong sending your message. Please email ${recipient} directly.`,
        'error',
      );
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Honeypot: a real person never fills the hidden field. Silently no-op so bots
    // get a success-looking result without anything being delivered.
    const honeypot = form.querySelector<HTMLInputElement>('[name="company"]');
    if (honeypot?.value) {
      form.reset();
      setStatus('Thanks — your message has been sent.', 'success');
      return;
    }

    const failed = validate();
    if (failed.length > 0) {
      setStatus('Please fix the highlighted fields and try again.', 'error');
      control(failed[0])?.focus();
      return;
    }

    if (mode === 'web3forms' && accessKey) {
      void deliverByWeb3Forms();
    } else {
      deliverByMailto();
    }
  });

  // Clear a field's error as soon as the visitor starts correcting it.
  (['name', 'email', 'phone', 'message'] as Fields[]).forEach((name) => {
    control(name)?.addEventListener('input', () => clearError(name));
  });
}
