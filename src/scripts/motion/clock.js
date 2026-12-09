function formatClockText(tz) {
  const now = new Date();
  const timeStr = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
    .format(now)
    .replace(/\u202F/g, ' ');

  const dateStr = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(now);

  const tzPart =
    new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      timeZoneName: 'shortOffset',
    })
      .formatToParts(now)
      .find((p) => p.type === 'timeZoneName')?.value || 'GMT+00';

  const offset =
    tzPart === 'GMT' || tzPart === 'UTC'
      ? 'GMT+00'
      : tzPart.replace(/GMT([+-])(\d)(?!\d)/, 'GMT$10$2');

  return `${timeStr} ${dateStr} (${offset})`;
}

export function initClock({ onCleanup }) {
  const clocks = [...document.querySelectorAll('[data-clock]')];
  if (!clocks.length) return;

  const update = () => {
    clocks.forEach((el) => {
      const tz = el.dataset.clockTz || 'Asia/Karachi';
      el.textContent = formatClockText(tz);
    });
  };

  update();
  const timer = window.setInterval(update, 15000);
  onCleanup(() => clearInterval(timer));
}
