import gsap from 'gsap';

export function initServices({ reduced, onCleanup }) {
  const list = document.querySelector('[data-services-list]');
  if (!list) return;

  const rows = [...list.querySelectorAll('[data-service-row]')];
  if (!rows.length) return;

  let activeIdx = -1;
  let lastInputTouch = false;

  const setActive = (nextIdx, animateLabels = true) => {
    if (nextIdx === activeIdx) return;
    activeIdx = nextIdx;

    rows.forEach((row, idx) => {
      const isActive = idx === nextIdx;
      row.classList.toggle('is-active', isActive);
      const btn = row.querySelector('[data-service-trigger]');
      btn?.setAttribute('aria-expanded', isActive ? 'true' : 'false');

      const vid = row.querySelector('video');
      if (vid) {
        if (isActive && !reduced) vid.play().catch(() => {});
        else vid.pause();
      }

      const labels = row.querySelectorAll('.service-row__pills .text-label');
      if (labels.length) {
        gsap.killTweensOf(labels);
        if (isActive && animateLabels && !reduced) {
          gsap.fromTo(
            labels,
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.35,
              stagger: 0.035,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
            }
          );
        } else {
          gsap.set(labels, { clearProps: 'transform,opacity' });
        }
      }
    });
  };

  setActive(-1, false);

  const listeners = [];
  const addListener = (el, event, handler) => {
    if (!el) return;
    el.addEventListener(event, handler);
    listeners.push(() => el.removeEventListener(event, handler));
  };

  const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  rows.forEach((row, idx) => {
    const btn = row.querySelector('[data-service-trigger]');

    addListener(btn, 'pointerdown', (e) => {
      lastInputTouch = e.pointerType === 'touch';
    });

    addListener(btn, 'pointerenter', (e) => {
      if (e.pointerType === 'touch' || lastInputTouch) return;
      setActive(idx, true);
    });

    addListener(row, 'pointerleave', (e) => {
      if (e.pointerType === 'touch' || lastInputTouch) return;
      if (activeIdx === idx) setActive(-1, false);
    });

    addListener(row, 'focusin', (e) => {
      if (lastInputTouch || !e.target?.matches(':focus-visible')) return;
      setActive(idx, true);
    });

    addListener(row, 'focusout', (e) => {
      if (!row.contains(e.relatedTarget) && activeIdx === idx && !lastInputTouch) {
        setActive(-1, false);
      }
    });

    addListener(btn, 'click', () => {
      if (!lastInputTouch && canHover()) return;
      setActive(activeIdx === idx ? -1 : idx, true);
    });
  });

  onCleanup(() => {
    listeners.forEach((off) => off());
  });
}
