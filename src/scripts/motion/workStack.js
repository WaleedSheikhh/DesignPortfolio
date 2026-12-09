import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function animateCount(el) {
  if (el.dataset.counted === '1') return;
  el.dataset.counted = '1';

  const target = parseFloat(el.dataset.value || '0');
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const obj = { val: 0 };

  gsap.to(obj, {
    val: target,
    duration: 1.2,
    ease: 'expo.out',
    onUpdate: () => {
      const formatted = decimals > 0 ? obj.val.toFixed(decimals) : String(Math.round(obj.val));
      el.textContent = `${prefix}${formatted}${suffix}`;
    },
  });
}

export function initCountUps({ reduced, onCleanup }) {
  const els = gsap.utils.toArray('[data-count-up]').filter((el) => !el.closest('[data-work-panel]'));
  if (!els.length || reduced) return;

  const triggers = els.map((el) =>
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => animateCount(el),
    })
  );

  onCleanup(() => triggers.forEach((t) => t.kill()));
}

export function initWorkStack({ reduced, onCleanup }) {
  const section = document.querySelector('[data-selected-work]');
  if (!section) return;

  const cards = gsap.utils.toArray('[data-work-card]');
  const panels = gsap.utils.toArray('[data-work-panel]');
  const triggers = [];
  const tweens = [];

  const activatePanel = (idx) => {
    panels.forEach((panel, pIdx) => {
      const active = pIdx === idx;
      panel.classList.toggle('is-active', active);
      panel.setAttribute('aria-hidden', active ? 'false' : 'true');
      if (active && !reduced) {
        panel.querySelectorAll('[data-count-up]').forEach(animateCount);
      }
    });
  };

  if (reduced) {
    activatePanel(0);
    return;
  }

  const mm = gsap.matchMedia();

  mm.add('(min-width: 769px)', () => {
    cards.forEach((card, idx) => {
      const st = ScrollTrigger.create({
        trigger: card,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: () => activatePanel(idx),
        onEnterBack: () => activatePanel(idx),
      });
      triggers.push(st);

      const nextCard = cards[idx + 1];
      if (nextCard) {
        const tw = gsap.fromTo(
          card,
          { scale: 1, opacity: 1, filter: 'grayscale(0)' },
          {
            scale: 0.92,
            opacity: 0.45,
            filter: 'grayscale(1)',
            ease: 'none',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top bottom',
              end: 'top 12%',
              scrub: true,
            },
          }
        );
        tweens.push(tw);
      }
    });

    // Count up first panel when section enters
    if (panels[0]) {
      const firstTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top 75%',
        once: true,
        onEnter: () => panels[0].querySelectorAll('[data-count-up]').forEach(animateCount),
      });
      triggers.push(firstTrigger);
    }
  });

  onCleanup(() => {
    mm.revert();
    triggers.forEach((t) => t.kill());
    tweens.forEach((t) => t.kill());
  });
}
