import gsap from 'gsap';

export function initPreloader({ lenis, reduced, onCleanup }, onComplete) {
  const overlay = document.querySelector('[data-preloader]');
  const mark = document.querySelector('[data-preloader-mark]');

  let seen = false;
  try {
    seen = sessionStorage.getItem('mw_preloader_seen') === '1';
  } catch {}

  if (!overlay || !mark || reduced || seen) {
    if (overlay) overlay.style.display = 'none';
    onComplete?.();
    return;
  }

  lenis?.stop();

  const tl = gsap.timeline({
    onComplete: () => {
      try {
        sessionStorage.setItem('mw_preloader_seen', '1');
      } catch {}
      overlay.style.display = 'none';
      lenis?.start();
      onComplete?.();
    },
  });

  tl.to(mark, {
    yPercent: 0,
    y: 0,
    duration: 0.6,
    ease: 'expo.out',
  })
    .to({}, { duration: 0.4 })
    .to(overlay, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.8,
      ease: 'power3.inOut',
    });

  onCleanup(() => {
    tl.kill();
    lenis?.start();
  });
}
