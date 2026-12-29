import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initShowcase({ reduced, onCleanup }) {
  const root = document.querySelector('[data-showcase]');
  if (!root) return;

  const header = root.querySelector('[data-showcase-header]');
  const stack = root.querySelector('[data-showcase-stack]');
  const cards = gsap.utils.toArray('[data-showcase-card]', root);
  const panels = gsap.utils.toArray('[data-showcase-panel]', root);
  const cursorPill = root.querySelector('[data-showcase-cursor]');
  const hoverTargets = gsap.utils.toArray('[data-showcase-hover]', root);
  const cleanups = [];
  let activeIdx = 0;

  const setActivePanel = (nextIdx, force = false) => {
    if (nextIdx === activeIdx && !force) return;
    activeIdx = nextIdx;

    panels.forEach((panel, idx) => {
      const isActive = idx === nextIdx;
      const isPrev = idx < nextIdx;
      const isNext = idx > nextIdx;

      panel.classList.toggle('is-active', isActive);
      panel.classList.toggle('is-prev', isPrev);
      panel.classList.toggle('is-next', isNext);
      panel.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });
  };

  setActivePanel(0, true);

  if (!reduced) {
    if (header) {
      const headerTween = gsap.fromTo(
        header,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: header,
            start: 'top 86%',
            once: true,
          },
        },
      );
      cleanups.push(() => {
        headerTween.scrollTrigger?.kill();
        headerTween.kill();
      });
    }

    if (cards.length) {
      const mm = gsap.matchMedia();

      // Desktop: bidirectional scroll-driven focus stack + sticky left panel sync
      mm.add('(min-width: 901px)', () => {
        const timelines = [];
        const parallaxTweens = [];

        cards.forEach((card) => {
          // Single continuous scrubbed timeline: faded/scaled below -> active center -> faded/scaled above
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'bottom 5%',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            card,
            { scale: 0.91, opacity: 0.3, y: 28 },
            { scale: 1, opacity: 1, y: 0, duration: 0.34, ease: 'power1.out' },
          )
            .to(card, { scale: 1, opacity: 1, y: 0, duration: 0.32 })
            .to(card, { scale: 0.91, opacity: 0.3, y: -28, duration: 0.34, ease: 'power1.in' });

          timelines.push(tl);

          const media = card.querySelector('.showcase__media');
          if (media) {
            const parallax = gsap.fromTo(
              media,
              { scale: 1.07, yPercent: -2.5 },
              {
                scale: 1,
                yPercent: 2.5,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                  invalidateOnRefresh: true,
                },
              },
            );
            parallaxTweens.push(parallax);
          }
        });

        // Pick the card closest to viewport center for deterministic bidirectional sync
        const syncActivePanel = () => {
          const focusY = (window.innerHeight || 900) * 0.5;
          let closestIdx = 0;
          let minDist = Infinity;

          cards.forEach((card, idx) => {
            const rect = card.getBoundingClientRect();
            const cardCenter = rect.top + rect.height * 0.5;
            const dist = Math.abs(cardCenter - focusY);
            if (dist < minDist) {
              minDist = dist;
              closestIdx = idx;
            }
          });

          setActivePanel(closestIdx);
        };

        const syncTrigger = ScrollTrigger.create({
          trigger: stack || root,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: syncActivePanel,
          onEnter: syncActivePanel,
          onEnterBack: syncActivePanel,
          onRefresh: syncActivePanel,
        });

        syncActivePanel();

        return () => {
          syncTrigger.kill();
          timelines.forEach((tl) => {
            tl.scrollTrigger?.kill();
            tl.kill();
          });
          parallaxTweens.forEach((tw) => {
            tw.scrollTrigger?.kill();
            tw.kill();
          });
          gsap.set(cards, { clearProps: 'transform,opacity' });
        };
      });

      // Mobile / Tablet: smooth single-column bidirectional focus animation
      mm.add('(max-width: 900px)', () => {
        const timelines = [];

        cards.forEach((card) => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: 'top 96%',
              end: 'bottom 4%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            card,
            { scale: 0.95, opacity: 0.45, y: 18 },
            { scale: 1, opacity: 1, y: 0, duration: 0.32, ease: 'power1.out' },
          )
            .to(card, { scale: 1, opacity: 1, y: 0, duration: 0.36 })
            .to(card, { scale: 0.95, opacity: 0.45, y: -18, duration: 0.32, ease: 'power1.in' });

          timelines.push(tl);
        });

        return () => {
          timelines.forEach((tl) => {
            tl.scrollTrigger?.kill();
            tl.kill();
          });
          gsap.set(cards, { clearProps: 'transform,opacity' });
        };
      });

      cleanups.push(() => mm.revert());
    }
  }

  // Cursor-following "View project" pill on card hover (desktop fine pointers)
  if (
    cursorPill &&
    hoverTargets.length &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  ) {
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
  });
}
