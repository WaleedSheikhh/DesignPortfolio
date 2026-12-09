import gsap from 'gsap';

export function initSocialPage({ reduced, onCleanup }) {
  const filterWrap = document.querySelector('[data-social-page]');
  const grid = document.querySelector('[data-post-grid]');
  if (!filterWrap || !grid) return;

  const clientGroup = filterWrap.querySelector('[data-filter-group="client"]');
  const platformGroup = filterWrap.querySelector('[data-filter-group="platform"]');
  const tiles = [...grid.querySelectorAll('[data-post-tile]')];
  const loadMoreBtn = document.querySelector('#social-load-more');
  const loadMoreWrap = document.querySelector('[data-load-more-wrap]');
  const pageSize = parseInt(grid.dataset.pageSize || '24', 10);

  const params = new URLSearchParams(window.location.search);
  const parseList = (key) => {
    const raw = params.get(key);
    return raw ? raw.split(',').filter(Boolean) : [];
  };

  let activeClients = parseList('client');
  let activePlatforms = parseList('platform');
  let visibleLimit = pageSize;

  const syncPills = (group, selected) => {
    if (!group) return;
    const isAll = selected.length === 0;
    group.querySelectorAll('[data-filter-value]').forEach((btn) => {
      const val = btn.dataset.filterValue;
      const pressed = val === 'all' ? isAll : selected.includes(val);
      btn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    });
  };

  const applyFilters = (newlyRevealed = []) => {
    let matchedCount = 0;
    let shownCount = 0;

    tiles.forEach((tile) => {
      const clientMatch =
        activeClients.length === 0 || activeClients.includes(tile.dataset.client || '');
      const platformMatch =
        activePlatforms.length === 0 || activePlatforms.includes(tile.dataset.platform || '');
      const matches = clientMatch && platformMatch;

      if (matches) {
        matchedCount++;
        if (shownCount < visibleLimit) {
          tile.hidden = false;
          shownCount++;
        } else {
          tile.hidden = true;
        }
      } else {
        tile.hidden = true;
      }
    });

    if (loadMoreWrap) {
      loadMoreWrap.hidden = shownCount >= matchedCount;
    }

    if (newlyRevealed.length && !reduced) {
      gsap.fromTo(
        newlyRevealed,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'expo.out',
          stagger: 0.03,
          clearProps: 'transform,opacity',
        }
      );
    }

    const nextParams = new URLSearchParams(window.location.search);
    if (activeClients.length) nextParams.set('client', activeClients.join(','));
    else nextParams.delete('client');
    if (activePlatforms.length) nextParams.set('platform', activePlatforms.join(','));
    else nextParams.delete('platform');

    const qs = nextParams.toString();
    window.history.replaceState({}, '', qs ? `${window.location.pathname}?${qs}` : window.location.pathname);

    syncPills(clientGroup, activeClients);
    syncPills(platformGroup, activePlatforms);
  };

  applyFilters();

  const toggleMulti = (list, value) => {
    if (value === 'all') return [];
    return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
  };

  const onClientClick = (e) => {
    const btn = e.target.closest('[data-filter-value]');
    if (!btn) return;
    activeClients = toggleMulti(activeClients, btn.dataset.filterValue);
    visibleLimit = pageSize;
    applyFilters();
  };

  const onPlatformClick = (e) => {
    const btn = e.target.closest('[data-filter-value]');
    if (!btn) return;
    activePlatforms = toggleMulti(activePlatforms, btn.dataset.filterValue);
    visibleLimit = pageSize;
    applyFilters();
  };

  const onLoadMore = () => {
    const prevVisible = tiles.filter((t) => !t.hidden);
    visibleLimit += pageSize;
    applyFilters();
    const nowVisible = tiles.filter((t) => !t.hidden);
    const added = nowVisible.filter((t) => !prevVisible.includes(t));
    if (added.length && !reduced) {
      gsap.fromTo(
        added,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'expo.out',
          stagger: 0.03,
          clearProps: 'transform,opacity',
        }
      );
    }
  };

  const hoverListeners = [];
  if (!reduced) {
    tiles.forEach((tile) => {
      const vid = tile.querySelector('[data-hover-video]');
      if (!vid) return;
      const play = () => vid.play().catch(() => {});
      const pause = () => vid.pause();
      tile.addEventListener('pointerenter', play);
      tile.addEventListener('pointerleave', pause);
      tile.addEventListener('focusin', play);
      tile.addEventListener('focusout', pause);
      hoverListeners.push({ tile, play, pause });
    });
  }

  clientGroup?.addEventListener('click', onClientClick);
  platformGroup?.addEventListener('click', onPlatformClick);
  loadMoreBtn?.addEventListener('click', onLoadMore);

  onCleanup(() => {
    clientGroup?.removeEventListener('click', onClientClick);
    platformGroup?.removeEventListener('click', onPlatformClick);
    loadMoreBtn?.removeEventListener('click', onLoadMore);
    hoverListeners.forEach(({ tile, play, pause }) => {
      tile.removeEventListener('pointerenter', play);
      tile.removeEventListener('pointerleave', pause);
      tile.removeEventListener('focusin', play);
      tile.removeEventListener('focusout', pause);
    });
  });
}
