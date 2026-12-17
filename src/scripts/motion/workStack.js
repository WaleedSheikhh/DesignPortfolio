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
  const cursorPill = document.querySelector('[data-work-cursor]');
  const hoverTargets = gsap.utils.toArray('[data-work-hover-target]');
  const triggers = [];
  const tweens = [];
  const cleanups = [];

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

  if (!reduced) {
    // Stacking recession animation across both desktop and mobile
    cards.forEach((card, idx) => {
      const nextCard = cards[idx + 1];
      if (nextCard) {
        const tw = gsap.fromTo(
          card,
          { scale: 1, opacity: 1 },
          {
            scale: 0.94,
            opacity: 0.72,
            ease: 'none',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top bottom',
              end: 'top 14%',
              scrub: true,
            },
          }
        );
        tweens.push(tw);
      }
    });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 769px)', () => {
      activatePanel(0);

      const desktopTriggers = [];
      cards.forEach((card, idx) => {
        if (idx > 0) {
          const st = ScrollTrigger.create({
            trigger: card,
            start: 'top 55%',
            onEnter: () => activatePanel(idx),
            onLeaveBack: () => activatePanel(idx - 1),
          });
          desktopTriggers.push(st);
        }
      });

      if (panels[0]) {
        const firstTrigger = ScrollTrigger.create({
          trigger: section,
          start: 'top 75%',
          once: true,
          onEnter: () => panels[0].querySelectorAll('[data-count-up]').forEach(animateCount),
        });
        desktopTriggers.push(firstTrigger);
      }

      return () => desktopTriggers.forEach((t) => t.kill());
    });

    cleanups.push(() => mm.revert());
  } else {
    activatePanel(0);
  }

  // Cursor-following "View project" pill on card hover (pointer fine devices)
  if (cursorPill && hoverTargets.length && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let visible = false;
    let rafId = null;

    const tick = () => {
      curX += (targetX - curX) * 0.2;
      curY += (targetY - curY) * 0.2;
      cursorPill.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${visible ? 1 : 0.86})`;

      if (visible || Math.abs(targetX - curX) > 0.3 || Math.abs(targetY - curY) > 0.3) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onEnter = (e) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        curX = targetX;
        curY = targetY;
      }
      visible = true;
      cursorPill.classList.add('is-visible');
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      visible = false;
      cursorPill.classList.remove('is-visible');
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    hoverTargets.forEach((el) => {
      el.addEventListener('pointerenter', onEnter);
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
    });

    cleanups.push(() => {
      if (rafId) cancelAnimationFrame(rafId);
      hoverTargets.forEach((el) => {
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
    });
  }

  onCleanup(() => {
    cleanups.forEach((fn) => fn());
    triggers.forEach((t) => t.kill());
    tweens.forEach((t) => t.kill());
  });
}
