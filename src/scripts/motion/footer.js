import gsap from 'gsap';

export function initFooter({ lenis, reduced, onCleanup }) {
  const footer = document.querySelector('[data-site-footer]');
  if (!footer) return;

  const wordmarkWrap = footer.querySelector('[data-wordmark-wrap]');
  const wordmark = footer.querySelector('[data-wordmark]');
  const wordmarkSvg = footer.querySelector('[data-wordmark-svg]');
  const wordmarkText = footer.querySelector('[data-wordmark-text]');
  const ctaHeading = footer.querySelector('[data-footer-cta-heading]');
  const topBtn = footer.querySelector('[data-back-to-top]');

  const fitWordmark = () => {
    if (!wordmarkSvg || !wordmarkText) return;
    try {
      const box = wordmarkText.getBBox();
      if (box.width > 0 && box.height > 0) {
        const padX = 4;
        const padY = 4;
        wordmarkSvg.setAttribute(
          'viewBox',
          `${(box.x - 1).toFixed(1)} ${(box.y - padY).toFixed(1)} ${(box.width + padX).toFixed(1)} ${(box.height + padY * 2).toFixed(1)}`
        );
      }
    } catch {}
  };

  fitWordmark();
  document.fonts?.ready?.then(fitWordmark);

  let observer = null;
  let ctaObserver = null;

  if (!reduced && wordmarkWrap && wordmark) {
    gsap.set(wordmark, { yPercent: 100 });
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(wordmark, {
              yPercent: 0,
              duration: 1.2,
              ease: 'expo.out',
              clearProps: 'transform',
            });
            observer?.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(wordmarkWrap);
  }

  if (!reduced && ctaHeading) {
    gsap.set(ctaHeading, { y: 20, opacity: 0 });
    ctaObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(ctaHeading, {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
            });
            ctaObserver?.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    ctaObserver.observe(ctaHeading);
  }

  const onTopClick = () => {
    if (lenis && !reduced) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  topBtn?.addEventListener('click', onTopClick);

  onCleanup(() => {
    observer?.disconnect();
    ctaObserver?.disconnect();
    topBtn?.removeEventListener('click', onTopClick);
  });
}
