import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initSocialPage({ reduced, onCleanup }) {
  const wrap = document.querySelector('[data-social-slider-wrap]');
  const slider = document.querySelector('[data-social-slider]');
  const track = document.querySelector('[data-social-slider-track]');
  if (!wrap || !slider || !track) return;

  const slides = [...track.querySelectorAll('.social-slide')];
  const hoverListeners = [];
  let setupFrame = 0;

  if (!reduced) {
    slides.forEach((slide) => {
      const vid = slide.querySelector('[data-hover-video]');
      if (!vid) return;
      const play = () => vid.play().catch(() => {});
      const pause = () => vid.pause();
      slide.addEventListener('pointerenter', play);
      slide.addEventListener('pointerleave', pause);
      slide.addEventListener('focusin', play);
      slide.addEventListener('focusout', pause);
      hoverListeners.push({ slide, play, pause });
    });
  }

  const mm = gsap.matchMedia();

  if (!reduced) {
    setupFrame = requestAnimationFrame(() => {
      setupFrame = 0;
      mm.add('(min-width: 769px)', () => {
        const getShift = () => Math.max(0, track.scrollWidth - slider.clientWidth);
        if (getShift() <= 0) return;

        const tween = gsap.to(track, {
          x: () => -getShift(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'center center',
            end: () => `+=${Math.max(700, getShift())}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      ScrollTrigger.refresh();
    });
  }

  onCleanup(() => {
    if (setupFrame) cancelAnimationFrame(setupFrame);
    mm.revert();
    hoverListeners.forEach(({ slide, play, pause }) => {
      slide.removeEventListener('pointerenter', play);
      slide.removeEventListener('pointerleave', pause);
      slide.removeEventListener('focusin', play);
      slide.removeEventListener('focusout', pause);
    });
  });
}
