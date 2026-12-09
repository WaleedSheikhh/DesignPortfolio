import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

export function initWorkPage({ reduced, onCleanup }) {
  const controls = document.querySelector('[data-work-page]');
  if (!controls) return;

  const listEl = document.querySelector('[data-work-list]');
  const gridEl = document.querySelector('[data-work-grid]');
  const countWrap = document.querySelector('[data-work-count] .count-sup');
  const filterGroup = controls.querySelector('[data-filter-group="work-service"]');
  const viewButtons = [...controls.querySelectorAll('[data-view-mode]')];
  const preview = document.querySelector('[data-work-preview]');
  const previewImg = document.querySelector('[data-work-preview-img]');

  const params = new URLSearchParams(window.location.search);
  let activeService = params.get('service') || 'all';
  let activeView = params.get('view') === 'grid' ? 'grid' : 'list';

  const syncButtons = () => {
    filterGroup?.querySelectorAll('[data-filter-value]').forEach((btn) => {
      const match = btn.dataset.filterValue?.toLowerCase() === activeService.toLowerCase();
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });
    viewButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.viewMode === activeView ? 'true' : 'false');
    });
  };

  const applyFilterAndView = (animate = true) => {
    const activeContainer = activeView === 'grid' ? gridEl : listEl;
    const allItems = [...document.querySelectorAll('[data-work-item]')];
    const activeItems = activeContainer
      ? [...activeContainer.querySelectorAll('[data-work-item]')]
      : [];

    const state = animate && !reduced && activeItems.length ? Flip.getState(activeItems) : null;

    if (listEl) listEl.hidden = activeView !== 'list';
    if (gridEl) gridEl.hidden = activeView !== 'grid';

    let visibleCount = 0;
    allItems.forEach((item) => {
      const svcs = JSON.parse(item.dataset.services || '[]');
      const matches =
        activeService === 'all' ||
        svcs.some((s) => s.toLowerCase() === activeService.toLowerCase());
      item.hidden = !matches;
      if (matches && item.closest(activeView === 'grid' ? '[data-work-grid]' : '[data-work-list]')) {
        visibleCount++;
      }
    });

    if (countWrap) {
      countWrap.textContent = `(${String(visibleCount).padStart(2, '0')})`;
    }

    if (state) {
      Flip.from(state, {
        duration: 0.45,
        ease: 'power3.out',
        stagger: 0.03,
        simple: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35 }),
        onLeave: (els) => gsap.set(els, { opacity: 0 }),
      });
    }

    const nextParams = new URLSearchParams(window.location.search);
    if (activeService === 'all') nextParams.delete('service');
    else nextParams.set('service', activeService);
    if (activeView === 'list') nextParams.delete('view');
    else nextParams.set('view', activeView);

    const qs = nextParams.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState({}, '', nextUrl);
    syncButtons();
  };

  applyFilterAndView(false);

  const onFilterClick = (e) => {
    const btn = e.target.closest('[data-filter-value]');
    if (!btn) return;
    activeService = btn.dataset.filterValue || 'all';
    applyFilterAndView(true);
  };

  const onViewClick = (e) => {
    const btn = e.target.closest('[data-view-mode]');
    if (!btn) return;
    const mode = btn.dataset.viewMode;
    if (mode && mode !== activeView) {
      activeView = mode;
      applyFilterAndView(true);
    }
  };

  filterGroup?.addEventListener('click', onFilterClick);
  viewButtons.forEach((btn) => btn.addEventListener('click', onViewClick));

  // Cursor-follow tilted cover preview on list hover
  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let lastX = 0;
  let tilt = 0;
  let rafId = null;
  let previewVisible = false;

  const tick = () => {
    curX += (targetX - curX) * 0.12;
    curY += (targetY - curY) * 0.12;
    const vx = targetX - lastX;
    lastX = targetX;
    const targetTilt = Math.max(-4, Math.min(4, vx * 0.25));
    tilt += (targetTilt - tilt) * 0.15;

    if (preview) {
      preview.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${tilt.toFixed(2)}deg)`;
    }

    if (previewVisible || Math.abs(targetX - curX) > 0.3 || Math.abs(tilt) > 0.05) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  const onListMove = (e) => {
    if (reduced || window.innerWidth <= 768) return;
    const row = e.target.closest('.work-list__row');
    if (row && preview && previewImg) {
      const src = row.dataset.previewSrc || '';
      if (src && previewImg.getAttribute('src') !== src) {
        previewImg.setAttribute('src', src);
        previewImg.setAttribute('alt', row.dataset.previewAlt || '');
      }
      targetX = e.clientX;
      targetY = e.clientY;
      if (!previewVisible) {
        curX = targetX;
        curY = targetY;
        lastX = targetX;
        previewVisible = true;
        preview.classList.add('is-visible');
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    }
  };

  const onListLeave = () => {
    previewVisible = false;
    preview?.classList.remove('is-visible');
  };

  listEl?.addEventListener('pointermove', onListMove);
  listEl?.addEventListener('pointerleave', onListLeave);

  onCleanup(() => {
    filterGroup?.removeEventListener('click', onFilterClick);
    viewButtons.forEach((btn) => btn.removeEventListener('click', onViewClick));
    listEl?.removeEventListener('pointermove', onListMove);
    listEl?.removeEventListener('pointerleave', onListLeave);
    if (rafId) cancelAnimationFrame(rafId);
  });
}
