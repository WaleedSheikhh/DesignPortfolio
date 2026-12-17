import { animatePixelHeart } from './testimonials.js';

export function initContactPage({ reduced, onCleanup }) {
  const root = document.querySelector('[data-contact-page]');
  if (!root) return;

  const copyBtn = root.querySelector('[data-copy-email]');
  const copyLabel = copyBtn?.querySelector('[data-copy-label]');
  let copyTimer = null;

  const setCopyText = (text) => {
    if (copyLabel) copyLabel.textContent = text;
    else if (copyBtn) copyBtn.textContent = text;
  };

  const onCopy = async () => {
    if (!copyBtn) return;
    const email = copyBtn.dataset.copyEmail || '';
    try {
      await navigator.clipboard.writeText(email);
      setCopyText('Copied ✓');
    } catch {
      setCopyText(email);
    }
    clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      setCopyText('Copy email');
    }, 1600);
  };

  copyBtn?.addEventListener('click', onCopy);

  const form = root.querySelector('[data-contact-form]');
  const successBox = root.querySelector('[data-contact-success]');
  const statusEl = root.querySelector('[data-form-status]');

  const pillGroups = [...root.querySelectorAll('[data-pill-select]')];
  const pillHandlers = [];

  pillGroups.forEach((group) => {
    const mode = group.dataset.pillSelect;
    const inputName = group.dataset.pillInput;
    const hiddenInput = form?.querySelector(`input[name="${inputName}"]`);

    const handler = (e) => {
      const btn = e.target.closest('[data-pill-option]');
      if (!btn) return;
      const val = btn.dataset.pillOption || '';
      const buttons = [...group.querySelectorAll('[data-pill-option]')];

      if (mode === 'single') {
        const already = btn.getAttribute('aria-pressed') === 'true';
        buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        btn.setAttribute('aria-pressed', already ? 'false' : 'true');
        if (hiddenInput) hiddenInput.value = already ? '' : val;
      } else {
        const next = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', next ? 'true' : 'false');
        const selected = buttons
          .filter((b) => b.getAttribute('aria-pressed') === 'true')
          .map((b) => b.dataset.pillOption);
        if (hiddenInput) hiddenInput.value = selected.join(', ');
      }
    };

    group.addEventListener('click', handler);
    pillHandlers.push({ group, handler });
  });

  const setError = (field, message) => {
    const err = form?.querySelector(`[data-error-for="${field}"]`);
    if (err) err.textContent = message;
  };

  const clearErrors = () => {
    form?.querySelectorAll('[data-error-for]').forEach((el) => {
      el.textContent = '';
    });
    if (statusEl) statusEl.textContent = '';
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form) return;
    clearErrors();

    const fd = new FormData(form);
    if (String(fd.get('_gotcha') || '').trim() !== '') {
      // Honeypot triggered — silently acknowledge without submitting
      form.hidden = true;
      if (successBox) successBox.hidden = false;
      return;
    }

    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();

    let valid = true;
    if (!name) {
      setError('name', 'Please enter your name.');
      valid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('email', 'Please enter a valid email address.');
      valid = false;
    }
    if (!message || message.length < 10) {
      setError('message', 'Please include a short note (at least 10 characters).');
      valid = false;
    }

    if (!valid) {
      if (statusEl) statusEl.textContent = 'Please check the highlighted fields above.';
      return;
    }

    const endpoint = form.dataset.endpoint || '';
    const fallbackEmail = form.dataset.fallbackEmail || '';
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          company: String(fd.get('company') || '').trim(),
          need: String(fd.get('need') || ''),
          budget: String(fd.get('budget') || ''),
          timeline: String(fd.get('timeline') || ''),
          message,
        }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      form.hidden = true;
      if (successBox) {
        successBox.hidden = false;
        const heart = successBox.querySelector('[data-pixel-heart]');
        animatePixelHeart(heart, reduced);
      }
    } catch {
      if (statusEl) {
        statusEl.innerHTML = `Could not send right now — please try again or email <a href="mailto:${fallbackEmail}" style="text-decoration: underline;">${fallbackEmail}</a> directly.`;
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  };

  form?.addEventListener('submit', onSubmit);

  onCleanup(() => {
    clearTimeout(copyTimer);
    copyBtn?.removeEventListener('click', onCopy);
    pillHandlers.forEach(({ group, handler }) => group.removeEventListener('click', handler));
    form?.removeEventListener('submit', onSubmit);
  });
}
