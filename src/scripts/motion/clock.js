function getClockParts(tz) {
  const now = new Date();
  const timeParts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(now);

  const get = (type) => timeParts.find((p) => p.type === type)?.value || '';
  const hhmmss = `${get('hour')}:${get('minute')}:${get('second')}`;
  const hhmm = `${get('hour')}:${get('minute')}`;
  const dayPeriod = get('dayPeriod');

  const dateShort = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(now);

  const dateLong = new Intl.DateTimeFormat('en-US', {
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

  return {
    hhmmss,
    dayPeriod,
    dateShort,
    offset,
    inlineText: `${hhmm} ${dayPeriod} ${dateLong} (${offset})`,
  };
}

export function initClock({ onCleanup }) {
  const inlineClocks = [...document.querySelectorAll('[data-clock]')];
  const widgetClocks = [...document.querySelectorAll('[data-clock-widget]')];
  if (!inlineClocks.length && !widgetClocks.length) return;

  const update = () => {
    inlineClocks.forEach((el) => {
      const tz = el.dataset.clockTz || 'Asia/Karachi';
      el.textContent = getClockParts(tz).inlineText;
    });

    widgetClocks.forEach((el) => {
      const tz = el.dataset.clockTz || 'Asia/Karachi';
      const parts = getClockParts(tz);
      const hms = el.querySelector('[data-clock-hms]');
      const period = el.querySelector('[data-clock-period]');
      const date = el.querySelector('[data-clock-date]');
      const tzLabel = el.querySelector('[data-clock-tz-label]');
      if (hms) hms.textContent = parts.hhmmss;
      if (period) period.textContent = parts.dayPeriod;
      if (date) date.textContent = parts.dateShort;
      if (tzLabel) tzLabel.textContent = parts.offset;
    });
  };

  update();
  const intervalMs = widgetClocks.length ? 1000 : 15000;
  const timer = window.setInterval(update, intervalMs);
  onCleanup(() => clearInterval(timer));
}
