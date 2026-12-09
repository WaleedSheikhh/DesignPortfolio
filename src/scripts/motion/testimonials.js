import gsap from 'gsap';

export function animatePixelHeart(svg, reduced = false) {
  if (!svg || reduced) return;
  const pixels = svg.querySelectorAll('[data-heart-pixel]');
  if (!pixels.length) return;
  gsap.fromTo(
    pixels,
    { scale: 0, transformOrigin: 'center center' },
    {
      scale: 1,
      duration: 0.3,
      ease: 'back.out(2)',
      stagger: { each: 0.02, from: 'random' },
      clearProps: 'transform',
    }
  );
}

export function initTestimonials({ reduced, onCleanup }) {
  const section = document.querySelector('[data-testimonials]');
  if (!section) return;

  const track = section.querySelector('[data-testimonial-track]');
  const prevBtn = section.querySelector('[data-testimonial-prev]');
  const nextBtn = section.querySelector('[data-testimonial-next]');
  const progressFill = section.querySelector('[data-testimonial-progress]');
  const cards = gsap.utils.toArray('[data-testimonial-card]', section);
  const heart = section.querySelector('[data-pixel-heart]');

  const tweens = [];

  if (!reduced && cards.length) {
    tweens.push(
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          stagger: 0.08,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: track,
            start: 'top 85%',
            once: true,
          },
        }
      )
    );
  }

  if (!reduced && heart) {
    tweens.push(
      gsap.fromTo(
        heart.querySelectorAll('[data-heart-pixel]'),
        { scale: 0, transformOrigin: 'center center' },
        {
          scale: 1,
          duration: 0.3,
          ease: 'back.out(2)',
          stagger: { each: 0.02, from: 'random' },
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        }
      )
    );
  }

  const updateProgress = () => {
    if (!track || !progressFill) return;
    const max = track.scrollWidth - track.clientWidth;
    const ratio = max > 0 ? track.scrollLeft / max : 0;
    const thumbRatio = track.scrollWidth > 0 ? track.clientWidth / track.scrollWidth : 0.3;
    const minW = Math.max(thumbRatio * 100, 18);
    const leftPct = ratio * (100 - minW);
    progressFill.style.width = `${minW.toFixed(1)}%`;
    progressFill.style.transform = `translateX(${((leftPct / minW) * 100).toFixed(1)}%)`;
  };

  const stepBy = (dir) => {
    if (!track) return;
    const firstCard = cards[0];
    const step = firstCard ? firstCard.getBoundingClientRect().width + 12 : track.clientWidth * 0.7;
    track.scrollBy({
      left: dir * step,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  const onPrev = () => stepBy(-1);
  const onNext = () => stepBy(1);

  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);
  track?.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  onCleanup(() => {
    tweens.forEach((t) => t.kill());
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
    track?.removeEventListener('scroll', updateProgress);
  });
}
