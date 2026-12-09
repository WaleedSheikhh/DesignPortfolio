import gsap from 'gsap';

export function initLightbox({ lenis, reduced, onCleanup }) {
  const modal = document.querySelector('[data-lightbox]');
  if (!modal) return;

  const captionEl = modal.querySelector('[data-lightbox-caption]');
  const counterEl = modal.querySelector('[data-lightbox-counter]');
  const imgEl = modal.querySelector('[data-lightbox-img]');
  const videoEl = modal.querySelector('[data-lightbox-video]');
  const wrapEl = modal.querySelector('[data-lightbox-wrap]');
  const stageEl = modal.querySelector('[data-lightbox-stage]');
  const prevBtn = modal.querySelector('[data-lightbox-prev]');
  const nextBtn = modal.querySelector('[data-lightbox-next]');
  const closeBtn = modal.querySelector('[data-lightbox-close]');

  let activeGroup = [];
  let activeIndex = 0;
  let lastTrigger = null;
  let isOpen = false;
  let touchStartX = 0;

  const renderItem = (triggerRect = null) => {
    const item = activeGroup[activeIndex];
    if (!item) return;

    const type = item.dataset.lightboxType || 'image';
    const src = item.dataset.lightboxSrc || '';
    const poster = item.dataset.lightboxPoster || '';
    const caption = item.dataset.lightboxCaption || '';
    const alt = item.dataset.lightboxAlt || caption;

    if (captionEl) captionEl.textContent = caption;
    if (counterEl) counterEl.textContent = `${activeIndex + 1} / ${activeGroup.length}`;

    if (type === 'video') {
      imgEl.hidden = true;
      videoEl.hidden = false;
      videoEl.poster = poster;
      videoEl.src = src;
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.hidden = true;
      imgEl.hidden = false;
      imgEl.src = src;
      imgEl.alt = alt;
    }

    if (triggerRect && !reduced && wrapEl) {
      requestAnimationFrame(() => {
        const dest = wrapEl.getBoundingClientRect();
        if (dest.width > 0 && dest.height > 0) {
          const dx = triggerRect.left + triggerRect.width / 2 - (dest.left + dest.width / 2);
          const dy = triggerRect.top + triggerRect.height / 2 - (dest.top + dest.height / 2);
          const sx = triggerRect.width / dest.width;
          const sy = triggerRect.height / dest.height;
          gsap.fromTo(
            wrapEl,
            { x: dx, y: dy, scaleX: sx, scaleY: sy, opacity: 0.7 },
            {
              x: 0,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              opacity: 1,
              duration: 0.7,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      });
    }
  };

  const openModal = (trigger) => {
    const groupName = trigger.dataset.lightboxGroup || 'default';
    activeGroup = [
      ...document.querySelectorAll(`[data-lightbox-trigger="true"][data-lightbox-group="${groupName}"]`),
    ].filter((el) => !el.hidden);

    activeIndex = Math.max(0, activeGroup.indexOf(trigger));
    lastTrigger = trigger;
    isOpen = true;

    const rect = trigger.getBoundingClientRect();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    lenis?.stop();

    renderItem(rect);
    closeBtn?.focus({ preventScroll: true });
  };

  const closeModal = () => {
    if (!isOpen) return;
    isOpen = false;
    videoEl?.pause();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    lenis?.start();
    lastTrigger?.focus({ preventScroll: true });
  };

  const showStep = (delta) => {
    if (!activeGroup.length) return;
    activeIndex = (activeIndex + delta + activeGroup.length) % activeGroup.length;
    renderItem(null);
  };

  const onDocClick = (e) => {
    const trigger = e.target.closest('[data-lightbox-trigger="true"]');
    if (!trigger) return;
    e.preventDefault();
    openModal(trigger);
  };

  const onKeyDown = (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showStep(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showStep(1);
    } else if (e.key === 'Tab') {
      const focusables = [prevBtn, nextBtn, closeBtn].filter(Boolean);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const onStageClick = (e) => {
    if (e.target === stageEl || e.target === modal) closeModal();
  };

  const onTouchStart = (e) => {
    touchStartX = e.changedTouches[0]?.clientX || 0;
  };

  const onTouchEnd = (e) => {
    const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
    if (Math.abs(dx) >= 40) {
      showStep(dx > 0 ? -1 : 1);
    }
  };

  const onPrev = () => showStep(-1);
  const onNext = () => showStep(1);

  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onKeyDown);
  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);
  closeBtn?.addEventListener('click', closeModal);
  stageEl?.addEventListener('click', onStageClick);
  modal.addEventListener('touchstart', onTouchStart, { passive: true });
  modal.addEventListener('touchend', onTouchEnd, { passive: true });

  onCleanup(() => {
    document.removeEventListener('click', onDocClick);
    document.removeEventListener('keydown', onKeyDown);
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
    closeBtn?.removeEventListener('click', closeModal);
    stageEl?.removeEventListener('click', onStageClick);
    modal.removeEventListener('touchstart', onTouchStart);
    modal.removeEventListener('touchend', onTouchEnd);
    videoEl?.pause();
    lenis?.start();
  });
}
