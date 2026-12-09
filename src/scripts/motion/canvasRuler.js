import gsap from 'gsap';

export function initCanvasRuler({ reduced, onCleanup }) {
  const ruler = document.querySelector('[data-canvas-ruler]');
  if (!ruler || reduced) return;

  const track = ruler.querySelector('[data-ruler-track]');
  const guide = ruler.querySelector('[data-ruler-guide]');

  let scrollTween = null;
  if (track) {
    scrollTween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: ruler,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  }

  let targetX = 0;
  let currentX = 0;
  let rafId = null;

  const tick = () => {
    currentX += (targetX - currentX) * 0.2;
    if (guide) {
      guide.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`;
    }
    if (Math.abs(targetX - currentX) > 0.2) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  const onMove = (e) => {
    const rect = ruler.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  ruler.addEventListener('pointermove', onMove, { passive: true });

  onCleanup(() => {
    scrollTween?.kill();
    ruler.removeEventListener('pointermove', onMove);
    if (rafId) cancelAnimationFrame(rafId);
  });
}
