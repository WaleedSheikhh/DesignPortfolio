import gsap from 'gsap';

let hasPlayedInitialLoad = false;

export function initPreloader({ lenis, reduced, onCleanup }, onComplete) {
  const overlay = document.querySelector('[data-preloader]');
  const stickers = gsap.utils.toArray('[data-preloader-sticker]');
  const counter = document.querySelector('[data-preloader-counter]');

  if (!overlay || !stickers.length || reduced || hasPlayedInitialLoad) {
    if (overlay) overlay.style.display = 'none';
    onComplete?.();
    return;
  }

  hasPlayedInitialLoad = true;
  lenis?.stop();

  const progress = { value: 0 };

  gsap.set(stickers, {
    scale: 0.2,
    opacity: 0,
    yPercent: 35,
  });

  const tl = gsap.timeline({
    onComplete: () => {
      overlay.style.display = 'none';
      lenis?.start();
      onComplete?.();
    },
  });

  tl.to(
    stickers,
    {
      scale: 1,
      opacity: 1,
      yPercent: 0,
      duration: 0.44,
      stagger: 0.06,
      ease: 'back.out(1.8)',
    },
    0.05
  )
    .to(
      progress,
      {
        value: 100,
        duration: 1.05,
        ease: 'power2.out',
        onUpdate: () => {
          if (counter) {
            counter.textContent = String(Math.round(progress.value)).padStart(2, '0');
          }
        },
      },
      0.05
    )
    .to({}, { duration: 0.25 })
    .to(stickers, {
      scale: 0.85,
      opacity: 0,
      yPercent: -30,
      duration: 0.35,
      stagger: { each: 0.02, from: 'end' },
      ease: 'power2.in',
    })
    .to(
      overlay,
      {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.6,
        ease: 'power3.inOut',
      },
      '-=0.18'
    );

  onCleanup(() => {
    tl.kill();
    lenis?.start();
  });
}
