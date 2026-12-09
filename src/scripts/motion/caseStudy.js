import gsap from 'gsap';

export function initCaseStudy({ reduced, onCleanup }) {
  const root = document.querySelector('[data-case-study]');
  if (!root || reduced) return;

  const tweens = [];
  const coverMedia = root.querySelector('[data-case-cover-media]');

  if (coverMedia) {
    tweens.push(
      gsap.fromTo(
        coverMedia,
        { scale: 1.1 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: coverMedia.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    );
  }

  root.querySelectorAll('[data-gallery-reveal]').forEach((item) => {
    tweens.push(
      gsap.fromTo(
        item,
        { clipPath: 'inset(8% round 4px)' },
        {
          clipPath: 'inset(0% round 4px)',
          duration: 1.0,
          ease: 'expo.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            once: true,
          },
        }
      )
    );
  });

  onCleanup(() => tweens.forEach((t) => t.kill()));
}
