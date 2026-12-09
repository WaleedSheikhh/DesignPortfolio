export function initFlipbooks({ reduced, onCleanup }) {
  const books = document.querySelectorAll('[data-flipbook]');
  if (!books.length || reduced) return;

  const intervals = [];
  const observers = [];

  books.forEach((book) => {
    const frames = [...book.querySelectorAll('[data-flip-frame]')];
    if (frames.length <= 1) return;

    let idx = 0;
    let timer = null;

    const start = () => {
      if (timer) return;
      timer = window.setInterval(() => {
        frames[idx]?.classList.remove('is-active');
        idx = (idx + 1) % frames.length;
        frames[idx]?.classList.add('is-active');
      }, 700);
      intervals.push(timer);
    };

    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) start();
          else stop();
        });
      },
      { threshold: 0.05 }
    );

    io.observe(book);
    observers.push({ io, stop });
  });

  onCleanup(() => {
    intervals.forEach((id) => clearInterval(id));
    observers.forEach(({ io, stop }) => {
      stop();
      io.disconnect();
    });
  });
}
