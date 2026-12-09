import gsap from 'gsap';

export function initHeader({ onCleanup }) {
  const header = document.querySelector('[data-site-header]');
  if (!header) return;

  let lastY = window.scrollY;
  let isHidden = false;

  const update = () => {
    const y = window.scrollY;
    const heroThreshold = Math.max(window.innerHeight * 0.5, 360);
    header.classList.toggle('is-scrolled', y > heroThreshold);

    const menuOpen = document.querySelector('[data-menu-overlay]')?.classList.contains('is-open');
    if (menuOpen) {
      if (isHidden) {
        isHidden = false;
        gsap.to(header, { yPercent: 0, duration: 0.3, ease: 'power3.out' });
      }
      lastY = y;
      return;
    }

    if (y > 120 && y > lastY + 4 && !isHidden) {
      isHidden = true;
      gsap.to(header, { yPercent: -100, duration: 0.4, ease: 'power3.out' });
    } else if ((y < lastY - 4 || y <= 120) && isHidden) {
      isHidden = false;
      gsap.to(header, { yPercent: 0, duration: 0.4, ease: 'power3.out' });
    }

    lastY = y;
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  onCleanup(() => {
    window.removeEventListener('scroll', update);
    gsap.set(header, { clearProps: 'transform' });
  });
}
