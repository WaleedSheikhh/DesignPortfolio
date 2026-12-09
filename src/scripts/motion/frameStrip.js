import gsap from 'gsap';

export function initFrameStrip({ reduced, onCleanup }) {
  const strip = document.querySelector('[data-frame-strip]');
  if (!strip || reduced) return;

  const row1 = strip.querySelector('[data-frame-row="1"]');
  const row2 = strip.querySelector('[data-frame-row="2"]');

  const mm = gsap.matchMedia();

  mm.add('(min-width: 521px)', () => {
    if (row1) {
      gsap.fromTo(
        row1,
        { xPercent: 0 },
        {
          xPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: strip,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    if (row2) {
      gsap.fromTo(
        row2,
        { xPercent: -12 },
        {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: strip,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }
  });

  onCleanup(() => mm.revert());
}
