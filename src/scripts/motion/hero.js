import gsap from 'gsap';

export function initHero({ reduced, onCleanup }) {
  const lines = gsap.utils.toArray('[data-hero-line]');
  const pills = gsap.utils.toArray('[data-hero-pills] .pill');
  const inlineMedia = document.querySelector('[data-hero-title] [data-inline-media]');
  const sub = document.querySelector('[data-hero-sub]');

  if (!lines.length) return;

  if (reduced) {
    const tl = gsap.fromTo(
      [...lines, sub].filter(Boolean),
      { opacity: 0 },
      { opacity: 1, duration: 0.2, clearProps: 'opacity' }
    );
    onCleanup(() => tl.kill());
    return;
  }

  const tl = gsap.timeline();

  tl.fromTo(
    lines,
    { yPercent: 110 },
    {
      yPercent: 0,
      duration: 1.0,
      ease: 'expo.out',
      stagger: 0.08,
      clearProps: 'transform',
    }
  );

  if (pills.length) {
    tl.fromTo(
      pills,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: 'expo.out',
        stagger: 0.06,
        clearProps: 'transform,opacity',
      },
      0.15
    );
  }

  if (inlineMedia) {
    tl.fromTo(
      inlineMedia,
      { clipPath: 'inset(50% round 0.12em)' },
      {
        clipPath: 'inset(0% round 0.12em)',
        duration: 0.8,
        ease: 'expo.out',
        clearProps: 'clipPath',
      },
      0.18
    );
  }

  if (sub) {
    tl.fromTo(
      sub,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      },
      0.5
    );
  }

  onCleanup(() => tl.kill());
}
