import gsap from 'gsap';

export function initCurvedReel({ reduced, onCleanup }) {
  const reels = gsap.utils.toArray('[data-curved-reel="true"]');
  if (!reels.length || reduced) return;

  const tweens = reels.map((reel) => {
    const ring = reel.querySelector('[data-reel-ring]');
    if (!ring) return null;

    return gsap.fromTo(
      ring,
      { '--spin': '10deg' },
      {
        '--spin': '-10deg',
        ease: 'none',
        scrollTrigger: {
          trigger: reel,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }).filter(Boolean);

  onCleanup(() => tweens.forEach((t) => t.kill()));
}
