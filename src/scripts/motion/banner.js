import gsap from 'gsap';

export function initBanner({ reduced, onCleanup }) {
  const banner = document.querySelector('[data-banner]');
  if (!banner) return;

  const media = banner.querySelector('[data-banner-media]');
  const actions = banner.querySelector('[data-banner-actions]');

  if (reduced) return;

  const tweens = [];

  if (media) {
    tweens.push(
      gsap.fromTo(
        media,
        { scale: 1.08 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: banner,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    );
  }

  if (actions) {
    tweens.push(
      gsap.fromTo(
        actions,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: banner,
            start: 'top 80%',
            once: true,
          },
        }
      )
    );
  }

  onCleanup(() => tweens.forEach((t) => t.kill()));
}
