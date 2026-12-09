import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

export function initHeadings({ reduced, onCleanup }) {
  const headings = gsap.utils.toArray('[data-reveal-heading]');
  if (!headings.length) return;

  const splits = [];
  const tweens = [];

  headings.forEach((heading) => {
    if (reduced) {
      const tw = gsap.fromTo(
        heading,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.2,
          scrollTrigger: {
            trigger: heading,
            start: 'top 85%',
            once: true,
          },
        }
      );
      tweens.push(tw);
      return;
    }

    const split = SplitText.create(heading, {
      type: 'lines',
      mask: 'lines',
    });
    splits.push(split);

    const tw = gsap.fromTo(
      split.lines,
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.08,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: heading,
          start: 'top 85%',
          once: true,
        },
      }
    );
    tweens.push(tw);
  });

  onCleanup(() => {
    tweens.forEach((t) => t.kill());
    splits.forEach((s) => s.revert());
  });
}
