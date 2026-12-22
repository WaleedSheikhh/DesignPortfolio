export function initMenu({ lenis, onCleanup }) {
  const toggle = document.querySelector('[data-menu-toggle]');
  const overlay = document.querySelector('[data-menu-overlay]');
  const closeButton = overlay?.querySelector('[data-menu-close]');
  if (!toggle || !overlay || !closeButton) return;

  let open = false;

  const getFocusables = () => [
    ...overlay.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ];

  const setOpen = (next) => {
    open = next;
    overlay.classList.toggle('is-open', open);
    overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? 'Close' : 'Menu';

    if (open) {
      lenis?.stop();
      closeButton.focus({ preventScroll: true });
    } else {
      lenis?.start();
      toggle.focus({ preventScroll: true });
    }
  };

  const onToggleClick = () => setOpen(!open);
  const onCloseClick = () => setOpen(false);

  const onKeyDown = (e) => {
    if (!open) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      return;
    }

    if (e.key === 'Tab') {
      const focusables = getFocusables();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const onLinkClick = () => {
    if (open) {
      open = false;
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
      lenis?.start();
    }
  };

  toggle.addEventListener('click', onToggleClick);
  closeButton.addEventListener('click', onCloseClick);
  document.addEventListener('keydown', onKeyDown);
  const links = overlay.querySelectorAll('a[href]');
  links.forEach((l) => l.addEventListener('click', onLinkClick));

  onCleanup(() => {
    toggle.removeEventListener('click', onToggleClick);
    closeButton.removeEventListener('click', onCloseClick);
    document.removeEventListener('keydown', onKeyDown);
    links.forEach((l) => l.removeEventListener('click', onLinkClick));
    lenis?.start();
  });
}
