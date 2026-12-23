import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initShowcase({ reduced, onCleanup }) {
  const root = document.querySelector('[data-showcase]');
  if (!root) return;

  const header = root.querySelector('[data-showcase-header]');
  const projects = gsap.utils.toArray('[data-showcase-project]', root);
  const tweens = [];
  const triggers = [];

  if (!reduced) {
    if (header) {
      const tween = gsap.fromTo(
        header,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            once: true,
          },
        },
      );
      tweens.push(tween);
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    }

    projects.forEach((project) => {
      const entrance = gsap.fromTo(
        project,
        { y: 64, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: project,
            start: 'top 88%',
            once: true,
          },
        },
      );
      tweens.push(entrance);
      if (entrance.scrollTrigger) triggers.push(entrance.scrollTrigger);

      const media = project.querySelector('.showcase__media');
      if (media) {
        const parallax = gsap.fromTo(
          media,
          { scale: 1.08, yPercent: -2 },
          {
            scale: 1,
            yPercent: 2,
            ease: 'none',
            scrollTrigger: {
              trigger: project,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          },
        );
        tweens.push(parallax);
        if (parallax.scrollTrigger) triggers.push(parallax.scrollTrigger);
      }
    });
  }

  onCleanup(() => {
    triggers.forEach((trigger) => trigger.kill());
    tweens.forEach((tween) => tween.kill());
  });
}
