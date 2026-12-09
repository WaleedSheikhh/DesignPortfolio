export function initMediaPlayback({ reduced, onCleanup }) {
  const videos = [...document.querySelectorAll('[data-viewport-video]')];
  if (!videos.length) return;

  if (reduced) {
    videos.forEach((v) => v.pause());
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { rootMargin: '140px 0px', threshold: 0.01 }
  );

  videos.forEach((v) => io.observe(v));

  onCleanup(() => {
    videos.forEach((v) => v.pause());
    io.disconnect();
  });
}
