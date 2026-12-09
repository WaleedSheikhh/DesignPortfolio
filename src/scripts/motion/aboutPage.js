import gsap from 'gsap';

export function initAboutPage({ reduced, onCleanup }) {
  if (reduced) return;

  const tweens = [];
  const timeline = document.querySelector('[data-timeline]');
  const playhead = document.querySelector('[data-timeline-playhead]');

  if (timeline && playhead) {
    tweens.push(
      gsap.fromTo(
        playhead,
        { left: '0%' },
        {
          left: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 75%',
            end: 'bottom 35%',
            scrub: true,
          },
        }
      )
    );
  }

  document.querySelectorAll('[data-about-photos] [data-parallax-speed]').forEach((item) => {
    const speed = parseFloat(item.dataset.parallaxSpeed || '-10');
    tweens.push(
      gsap.to(item, {
        yPercent: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: item,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    );
  });

  onCleanup(() => tweens.forEach((t) => t.kill()));
}
