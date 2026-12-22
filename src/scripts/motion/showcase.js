import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(Draggable, InertiaPlugin, ScrollTrigger);

export function initShowcase({ reduced, onCleanup }) {
  const root = document.querySelector('[data-showcase]');
  if (!root) return;

  const header = root.querySelector('[data-showcase-header]');
  const viewport = root.querySelector('[data-showcase-viewport]');
  const track = root.querySelector('[data-showcase-track]');
  const prev = root.querySelector('[data-showcase-prev]');
  const next = root.querySelector('[data-showcase-next]');
  const cursor = root.querySelector('[data-showcase-cursor]');
  const cards = gsap.utils.toArray('[data-showcase-card]', root);
  if (!header || !viewport || !track || !prev || !next || !cards.length) return;

  let points = [];
  let target = 0;
  let active = -1;
  let wheelTimer;
  let resetClickTimer;
  let dragged = false;
  let drag;
  let entranceTrigger;
  let entranceTween;
  let cursorXTo;
  let cursorYTo;

  const cursorEnabled =
    cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (cursorEnabled) {
    gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0.86, autoAlpha: 0 });
    cursorXTo = gsap.quickTo(cursor, 'x', {
      duration: reduced ? 0 : 0.18,
      ease: 'power3.out',
    });
    cursorYTo = gsap.quickTo(cursor, 'y', {
      duration: reduced ? 0 : 0.18,
      ease: 'power3.out',
    });
  }

  const nearest = (x) => points.indexOf(gsap.utils.snap(points, x));
  const getBounds = () => ({
    minX: points[points.length - 1],
    maxX: points[0],
  });

  const measure = () => {
    points = cards.map(
      (card) => viewport.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2),
    );
  };

  const setTarget = (index) => {
    target = gsap.utils.clamp(0, cards.length - 1, index);
    prev.disabled = target === 0;
    next.disabled = target === cards.length - 1;
  };

  const render = () => {
    if (!points.length) return;
    const index = nearest(gsap.getProperty(track, 'x'));
    if (index === active) return;
    active = index;

    cards.forEach((card, cardIndex) => {
      const isActive = cardIndex === index;
      card.classList.toggle('is-active', isActive);
      gsap.to(card, {
        scale: isActive ? 1 : 0.92,
        opacity: isActive ? 1 : 0.5,
        duration: reduced ? 0 : 0.4,
        overwrite: 'auto',
      });

      const video = card.querySelector('[data-showcase-video]');
      if (isActive && !reduced) video?.play().catch(() => {});
      else video?.pause();
    });
  };

  const goTo = (index) => {
    clearTimeout(wheelTimer);
    setTarget(index);
    gsap.to(track, {
      x: points[target],
      duration: reduced ? 0 : 0.7,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: render,
      onComplete: () => {
        drag.update();
        render();
      },
    });
  };

  measure();
  setTarget(0);
  gsap.set(track, { x: points[0] });

  [drag] = Draggable.create(track, {
    type: 'x',
    bounds: getBounds(),
    inertia: !reduced,
    edgeResistance: 0.8,
    snap: (value) => gsap.utils.snap(points, value),
    onPress() {
      clearTimeout(wheelTimer);
      gsap.killTweensOf(track);
    },
    onDrag() {
      dragged = true;
      render();
    },
    onDragEnd() {
      const index = nearest(reduced ? this.x : this.endX);
      if (reduced) {
        setTarget(index);
        gsap.set(track, { x: points[target] });
        drag.update();
        render();
      } else {
        setTarget(index);
      }
    },
    onThrowUpdate: render,
    onThrowComplete() {
      setTarget(nearest(gsap.getProperty(track, 'x')));
      render();
    },
  });

  const onPrev = () => goTo(target - 1);
  const onNext = () => goTo(target + 1);
  const moveCursor = (event) => {
    if (!cursorEnabled || dragged) return;
    cursorXTo(event.clientX);
    cursorYTo(event.clientY);
  };
  const showCursor = (event) => {
    if (!cursorEnabled || dragged) return;
    moveCursor(event);
    gsap.to(cursor, {
      autoAlpha: 1,
      scale: 1,
      duration: reduced ? 0 : 0.2,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };
  const hideCursor = () => {
    if (!cursorEnabled) return;
    gsap.to(cursor, {
      autoAlpha: 0,
      scale: 0.86,
      duration: reduced ? 0 : 0.16,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };
  const onFocusIn = (event) => {
    const link = event.target.closest('[data-showcase-link]');
    if (!link || !link.matches(':focus-visible')) return;
    const card = link.closest('[data-showcase-card]');
    const index = cards.indexOf(card);
    if (index !== -1) goTo(index);
  };
  const onPointerDown = () => {
    clearTimeout(resetClickTimer);
    dragged = false;
    hideCursor();
  };
  const onPointerUp = (event) => {
    if (!dragged && event.target.closest('[data-showcase-card]')) {
      showCursor(event);
    }
    resetClickTimer = window.setTimeout(() => {
      dragged = false;
    }, 250);
  };
  const onClickCapture = (event) => {
    if (!dragged) return;
    event.preventDefault();
    event.stopPropagation();
    dragged = false;
    clearTimeout(resetClickTimer);
  };
  const onWheel = (event) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    gsap.killTweensOf(track);
    const { minX, maxX } = getBounds();
    const x = gsap.utils.clamp(
      minX,
      maxX,
      Number(gsap.getProperty(track, 'x')) - event.deltaX,
    );
    gsap.set(track, { x });
    drag.update();
    setTarget(nearest(x));
    render();
    clearTimeout(wheelTimer);
    wheelTimer = window.setTimeout(
      () => goTo(nearest(gsap.getProperty(track, 'x'))),
      120,
    );
  };

  prev.addEventListener('click', onPrev);
  next.addEventListener('click', onNext);
  root.addEventListener('focusin', onFocusIn);
  track.addEventListener('pointerdown', onPointerDown, true);
  track.addEventListener('pointerup', onPointerUp, true);
  track.addEventListener('click', onClickCapture, true);
  viewport.addEventListener('wheel', onWheel, { passive: false });
  if (cursorEnabled) {
    cards.forEach((card) => {
      card.addEventListener('pointerenter', showCursor);
      card.addEventListener('pointermove', moveCursor);
      card.addEventListener('pointerleave', hideCursor);
    });
  }

  const resizeObserver = new ResizeObserver(() => {
    gsap.killTweensOf(track);
    measure();
    gsap.set(track, { x: points[target] });
    drag.applyBounds(getBounds());
    drag.update();
    render();
  });
  resizeObserver.observe(viewport);

  if (!reduced) {
    entranceTrigger = ScrollTrigger.create({
      trigger: root,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        entranceTween = gsap.fromTo(
          [header, viewport],
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
      },
    });
  }

  render();

  onCleanup(() => {
    clearTimeout(wheelTimer);
    clearTimeout(resetClickTimer);
    prev.removeEventListener('click', onPrev);
    next.removeEventListener('click', onNext);
    root.removeEventListener('focusin', onFocusIn);
    track.removeEventListener('pointerdown', onPointerDown, true);
    track.removeEventListener('pointerup', onPointerUp, true);
    track.removeEventListener('click', onClickCapture, true);
    viewport.removeEventListener('wheel', onWheel);
    if (cursorEnabled) {
      cards.forEach((card) => {
        card.removeEventListener('pointerenter', showCursor);
        card.removeEventListener('pointermove', moveCursor);
        card.removeEventListener('pointerleave', hideCursor);
      });
      gsap.killTweensOf(cursor);
    }
    resizeObserver.disconnect();
    entranceTrigger?.kill();
    entranceTween?.kill();
    drag.kill();
    cards.forEach((card) => {
      card.querySelector('[data-showcase-video]')?.pause();
      gsap.killTweensOf(card);
    });
    gsap.killTweensOf(track);
  });
}
