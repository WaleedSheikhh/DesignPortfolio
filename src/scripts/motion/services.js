import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initServices({ reduced, onCleanup }) {
  const list = document.querySelector('[data-services-list]');
  if (!list) return;

  const rows = [...list.querySelectorAll('[data-service-row]')];
  if (!rows.length) return;

  let activeIdx = 0;

  const setActive = (nextIdx, animatePills = true) => {
    if (nextIdx === activeIdx && rows[nextIdx]?.classList.contains('is-active')) return;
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

      if (isActive && animatePills && !reduced) {
        const pills = row.querySelectorAll('.service-row__pills .pill');
        if (pills.length) {
          gsap.fromTo(
            pills,
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.04,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      }
    });
  };

  setActive(0, false);

  const clickHandlers = rows.map((row, idx) => {
    const btn = row.querySelector('[data-service-trigger]');
    const handler = () => setActive(idx, true);
    btn?.addEventListener('click', handler);
    return { btn, handler };
  });

  const triggers = [];
  if (!reduced) {
    rows.forEach((row, idx) => {
      const st = ScrollTrigger.create({
        trigger: row,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => setActive(idx, true),
        onEnterBack: () => setActive(idx, true),
      });
      triggers.push(st);
    });
  }

  onCleanup(() => {
    clickHandlers.forEach(({ btn, handler }) => btn?.removeEventListener('click', handler));
    triggers.forEach((t) => t.kill());
  });
}
