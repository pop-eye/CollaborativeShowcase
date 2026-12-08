(() => {
  'use strict';

  // Floors ordered top (index 3 = Third Floor) to bottom (index 0 = Ground Floor)
  // SODA_FLOORS in floors.js is ordered ['03', '02', '01', '00']
  const FLOORS = window.SODA_FLOORS || [];
  const WORKS = window.SODA_WORKS || [];
  const META = window.SODA_SHOWCASE_META || {};

  // Map floor id ('00'..'03') -> numeric level (0..3)
  const levelById = {};
  const floorByLevel = {};
  FLOORS.forEach((f) => {
    const lvl = parseInt(f.id, 10);
    levelById[f.id] = lvl;
    floorByLevel[lvl] = f;
  });

  const MAX_LEVEL = FLOORS.length - 1; // 3
  const PLACE_MODE = new URLSearchParams(window.location.search).get('place') === '1';

  // State
  let currentLevel = 0; // Start on Ground Floor (0)
  let activeFloorLevel = 0;
  let isFlatMode = false;
  let selectedWorkId = null;

  // DOM Elements
  const siteTitleEl = document.getElementById('site-title');
  const siteSubEl = document.getElementById('site-subtitle');
  const stackStage = document.getElementById('stack-stage');
  const stackScene = document.getElementById('stack-scene');
  const sliderRail = document.querySelector('.floor-slider-rail');
  const sliderTrackWrap = document.getElementById('slider-track-wrap');
  const sliderThumb = document.getElementById('slider-thumb');
  const sliderStopsEl = document.getElementById('slider-stops');

  const activeFloorCodeEl = document.getElementById('active-floor-code');
  const activeFloorNameEl = document.getElementById('active-floor-name');
  const activeFloorSubEl = document.getElementById('active-floor-sub');
  const floorWorksStripEl = document.getElementById('floor-works-strip');

  const btnViewMode = document.getElementById('btn-view-mode');
  const viewModeLabel = document.getElementById('view-mode-label');
  const btnDirectory = document.getElementById('btn-directory');

  const placeBanner = document.getElementById('place-banner');
  const placeOutput = document.getElementById('place-output');

  const backdrop = document.getElementById('sheet-backdrop');
  const workSheet = document.getElementById('work-sheet');
  const sheetDragHandle = document.getElementById('sheet-drag-handle');
  const btnCloseSheet = document.getElementById('btn-close-sheet');
  const sheetTeamEl = document.getElementById('sheet-team');
  const sheetLocationEl = document.getElementById('sheet-location');
  const sheetTitleEl = document.getElementById('sheet-title');
  const sheetDescEl = document.getElementById('sheet-description');
  const sheetCreatorsEl = document.getElementById('sheet-creators');
  const sheetCounterEl = document.getElementById('sheet-counter');
  const btnPrevWork = document.getElementById('btn-prev-work');
  const btnNextWork = document.getElementById('btn-next-work');

  const directorySheet = document.getElementById('directory-sheet');
  const btnCloseDirectory = document.getElementById('btn-close-directory');
  const directoryListEl = document.getElementById('directory-list');

  // Cached layer elements by level (0..3)
  const layerElements = {};
  const stopButtons = {};

  function init() {
    if (META.title) siteTitleEl.textContent = META.title;
    if (META.subtitle) siteSubEl.textContent = META.subtitle;
    if (PLACE_MODE) {
      placeBanner.hidden = false;
    }

    buildFloorLayers();
    buildSliderStops();
    buildDirectory();
    bindEvents();

    // Initial render
    applyStackLayout(currentLevel);
    updateSliderThumb(currentLevel);
    updateFooterInfo(activeFloorLevel);

    // Handle flexible deep links (e.g. ?work=team-1, ?work=1, #team-1, or ?floor=02)
    handleInitialDeepLink();

    // Recompute vertical spacing on viewport resize
    window.addEventListener('resize', () => {
      applyStackLayout(currentLevel);
      updateSliderThumb(currentLevel);
    });
  }

  function handleInitialDeepLink() {
    const params = new URLSearchParams(window.location.search);
    const rawWork = params.get('work') || window.location.hash.replace(/^#/, '');
    const rawFloor = params.get('floor');

    if (rawWork) {
      const normalized = rawWork.trim().toLowerCase();
      const match = WORKS.find(
        (w) =>
          w.id.toLowerCase() === normalized ||
          String(w.teamNumber) === normalized ||
          `team-${w.teamNumber}` === normalized
      );
      if (match) {
        // Brief delay so initial layout paints cleanly before sheet slides up
        requestAnimationFrame(() => {
          openWorkSheet(match.id);
        });
        return;
      }
    }

    if (rawFloor && typeof levelById[rawFloor] === 'number') {
      goToFloor(levelById[rawFloor]);
    }
  }

  /* ------------------------------------------------------------------------
     Build 3D Stacked Floor Layers & Interactive Exhibition Pins
     ------------------------------------------------------------------------ */
  function buildFloorLayers() {
    stackScene.innerHTML = '';

    // Append from bottom (0) to top (3) so natural DOM order matches elevation
    for (let lvl = 0; lvl <= MAX_LEVEL; lvl++) {
      const floor = floorByLevel[lvl];
      const floorWorks = WORKS.filter((w) => w.floor === floor.id);

      const layer = document.createElement('div');
      layer.className = 'floor-layer';
      layer.dataset.level = String(lvl);
      layer.dataset.floorId = floor.id;

      const card = document.createElement('div');
      card.className = 'floor-card';

      // Corner slab badge
      const tag = document.createElement('span');
      tag.className = 'floor-slab-tag';
      tag.textContent = `${floor.shortLabel} · ${floor.name.toUpperCase()}`;
      card.appendChild(tag);

      // Architectural SVG wireframe
      const svgWrap = document.createElement('div');
      svgWrap.innerHTML = floor.svg.trim();
      const svgEl = svgWrap.firstElementChild;
      card.appendChild(svgEl);

      // Pins overlay (positioned using exact percentage of 640×420 viewBox)
      const pinsOverlay = document.createElement('div');
      pinsOverlay.className = 'pins-overlay';

      floorWorks.forEach((work) => {
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'work-pin';
        pin.dataset.workId = work.id;
        pin.style.left = `${(work.x / 640) * 100}%`;
        pin.style.top = `${(work.y / 420) * 100}%`;
        pin.setAttribute('aria-label', `${work.teamLabel}: ${work.title} (${work.room})`);

        pin.innerHTML = `
          <span class="work-pin-pulse" aria-hidden="true"></span>
          <span class="work-pin-dot">${work.teamNumber}</span>
        `;

        pin.addEventListener('click', (e) => {
          e.stopPropagation();
          if (activeFloorLevel !== lvl) {
            goToFloor(lvl);
            return;
          }
          openWorkSheet(work.id);
        });

        pinsOverlay.appendChild(pin);
      });

      card.appendChild(pinsOverlay);

      // Clicking an inactive ghost floor focuses it
      card.addEventListener('click', (e) => {
        if (activeFloorLevel !== lvl) {
          goToFloor(lvl);
          return;
        }
        // Optional coordinate picker mode (?place=1)
        if (PLACE_MODE) {
          const rect = svgEl.getBoundingClientRect();
          const relX = Math.round(((e.clientX - rect.left) / rect.width) * 640);
          const relY = Math.round(((e.clientY - rect.top) / rect.height) * 420);
          const clampedX = Math.max(0, Math.min(640, relX));
          const clampedY = Math.max(0, Math.min(420, relY));
          const snippet = `floor: '${floor.id}', x: ${clampedX}, y: ${clampedY}`;
          placeOutput.textContent = snippet;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(snippet).catch(() => {});
          }
        }
      });

      layer.appendChild(card);
      stackScene.appendChild(layer);
      layerElements[lvl] = layer;
    }
  }

  /* ------------------------------------------------------------------------
     Build Right-Side Vertical Floor Slider Stops
     ------------------------------------------------------------------------ */
  function buildSliderStops() {
    sliderStopsEl.innerHTML = '';

    // Top-to-bottom: 03 -> 02 -> 01 -> GF
    for (let lvl = MAX_LEVEL; lvl >= 0; lvl--) {
      const floor = floorByLevel[lvl];
      const floorWorks = WORKS.filter((w) => w.floor === floor.id);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slider-stop-btn';
      btn.role = 'tab';
      btn.dataset.level = String(lvl);
      btn.setAttribute('aria-label', `${floor.name} (${floorWorks.length} works)`);

      const dotsHtml = floorWorks
        .slice(0, 4)
        .map(() => '<span class="stop-dot"></span>')
        .join('');

      btn.innerHTML = `
        <span>${floor.shortLabel}</span>
        <span class="stop-dots" aria-hidden="true">${dotsHtml}</span>
      `;

      btn.addEventListener('click', () => {
        goToFloor(lvl);
      });

      sliderStopsEl.appendChild(btn);
      stopButtons[lvl] = btn;
    }
  }

  /* ------------------------------------------------------------------------
     Continuous 3D Stack Transform Engine
     ------------------------------------------------------------------------ */
  function applyStackLayout(level) {
    const stageH = stackStage.clientHeight || 560;
    const baseGap = Math.min(132, Math.max(82, stageH * 0.21));
    const stepGap = Math.min(48, Math.max(32, stageH * 0.08));
    const nearest = Math.round(level);

    for (let lvl = 0; lvl <= MAX_LEVEL; lvl++) {
      const layer = layerElements[lvl];
      const delta = lvl - level; // positive = above active, negative = below active
      const absDelta = Math.abs(delta);
      const isActive = lvl === nearest && absDelta < 0.45;

      layer.classList.toggle('is-active', isActive);

      if (isFlatMode) {
        const yOff = -delta * 260;
        const opacity = Math.max(0, 1 - absDelta * 1.4);
        const scale = 1 - absDelta * 0.06;
        layer.style.transform = `translate3d(0, ${yOff.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        layer.style.opacity = opacity.toFixed(3);
        layer.style.zIndex = String(10 - Math.round(absDelta * 3));
        layer.style.pointerEvents = opacity > 0.2 ? 'auto' : 'none';
        continue;
      }

      // Smooth piecewise vertical offset so floors separate cleanly from the active floor
      let translateY = 0;
      if (absDelta <= 1) {
        translateY = -delta * baseGap;
      } else {
        const sign = delta > 0 ? -1 : 1;
        translateY = sign * (baseGap + (absDelta - 1) * stepGap);
      }

      // Active floor tilts gently (18deg) for readability & easy tapping;
      // inactive floors tilt steeper (54deg) to create the stacked architectural slab look
      const tiltProgress = Math.min(1, absDelta);
      const rotateX = 16 + tiltProgress * 38;
      const scale = 1 - Math.min(0.24, absDelta * 0.13);

      // Opacity: active floor is 1.0, nearby ghost slabs remain clearly visible
      let opacity = 1;
      if (absDelta > 0.02) {
        opacity = Math.max(0.16, 0.44 - (absDelta - 0.5) * 0.14);
        if (absDelta < 0.5) {
          // Smooth blend between 1.0 and 0.44 as you scrub between floors
          opacity = 1 - (absDelta / 0.5) * 0.56;
        }
      }

      // Z-index & Z-translation: active floor sits forward in Z so 3D tilt never clips behind scene plane
      const zIndex = isActive ? 30 : 10 + lvl;
      const translateZ = isActive ? 50 : -Math.min(40, absDelta * 20);

      layer.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, ${translateZ.toFixed(1)}px) rotateX(${rotateX.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      layer.style.opacity = opacity.toFixed(3);
      layer.style.zIndex = String(zIndex);
      layer.style.pointerEvents = 'auto';
    }
  }

  function updateSliderThumb(level) {
    const padTop = 39; // center of top stop button inside track wrap
    const trackH = sliderTrackWrap.clientHeight || 260;
    const usable = Math.max(1, trackH - padTop * 2);
    // level MAX_LEVEL (3) is at top (0%), level 0 is at bottom (100%)
    const ratio = (MAX_LEVEL - level) / MAX_LEVEL;
    const topPx = padTop + ratio * usable;
    sliderThumb.style.top = `${topPx.toFixed(1)}px`;

    const nearest = Math.round(level);
    for (let lvl = 0; lvl <= MAX_LEVEL; lvl++) {
      const btn = stopButtons[lvl];
      const active = lvl === nearest;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    }
  }

  function updateFooterInfo(level) {
    const floor = floorByLevel[level];
    if (!floor) return;

    activeFloorCodeEl.textContent = floor.shortLabel;
    activeFloorNameEl.textContent = floor.name;
    activeFloorSubEl.textContent = floor.subtitle;

    const floorWorks = WORKS.filter((w) => w.floor === floor.id);
    floorWorksStripEl.innerHTML = '';

    if (floorWorks.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'work-chip-room';
      empty.textContent = 'No works listed on this floor.';
      floorWorksStripEl.appendChild(empty);
      return;
    }

    floorWorks.forEach((work) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'work-chip';
      chip.innerHTML = `
        <span class="work-chip-num">${work.teamNumber}</span>
        <span>${escapeHtml(work.title)}</span>
        <span class="work-chip-room">${escapeHtml(work.room)}</span>
      `;
      chip.addEventListener('click', () => openWorkSheet(work.id));
      floorWorksStripEl.appendChild(chip);
    });
  }

  function goToFloor(level) {
    const clamped = Math.max(0, Math.min(MAX_LEVEL, Math.round(level)));
    currentLevel = clamped;
    activeFloorLevel = clamped;
    applyStackLayout(currentLevel);
    updateSliderThumb(currentLevel);
    updateFooterInfo(activeFloorLevel);
  }

  /* ------------------------------------------------------------------------
     Pointer / Touch Interactions (Slider Drag + Stage Swipe + Wheel)
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // 1. Vertical Slider Dragging
    let sliderDragging = false;
    let sliderMoved = false;
    let pointerStartY = 0;

    function levelFromClientY(clientY) {
      const rect = sliderTrackWrap.getBoundingClientRect();
      const pad = 39;
      const usable = Math.max(1, rect.height - pad * 2);
      const ratio = (clientY - (rect.top + pad)) / usable;
      const clampedRatio = Math.max(0, Math.min(1, ratio));
      return MAX_LEVEL * (1 - clampedRatio);
    }

    sliderTrackWrap.addEventListener('pointerdown', (e) => {
      sliderDragging = true;
      sliderMoved = false;
      pointerStartY = e.clientY;
      sliderTrackWrap.setPointerCapture(e.pointerId);
      sliderRail.classList.add('is-dragging');
      stackStage.classList.add('is-scrubbing');

      const lvl = levelFromClientY(e.clientY);
      currentLevel = lvl;
      applyStackLayout(currentLevel);
      updateSliderThumb(currentLevel);
      const nearest = Math.round(currentLevel);
      if (nearest !== activeFloorLevel) {
        activeFloorLevel = nearest;
        updateFooterInfo(activeFloorLevel);
      }
    });

    sliderTrackWrap.addEventListener('pointermove', (e) => {
      if (!sliderDragging) return;
      if (Math.abs(e.clientY - pointerStartY) > 4) sliderMoved = true;
      const lvl = levelFromClientY(e.clientY);
      currentLevel = lvl;
      applyStackLayout(currentLevel);
      updateSliderThumb(currentLevel);
      const nearest = Math.round(currentLevel);
      if (nearest !== activeFloorLevel) {
        activeFloorLevel = nearest;
        updateFooterInfo(activeFloorLevel);
      }
    });

    function endSliderDrag() {
      if (!sliderDragging) return;
      sliderDragging = false;
      sliderRail.classList.remove('is-dragging');
      stackStage.classList.remove('is-scrubbing');
      goToFloor(Math.round(currentLevel));
    }

    sliderTrackWrap.addEventListener('pointerup', endSliderDrag);
    sliderTrackWrap.addEventListener('pointercancel', endSliderDrag);

    // 2. Vertical Swipe directly on the 3D Stack Stage
    let stageDragging = false;
    let stageStartY = 0;
    let stageStartLevel = 0;
    let stageDidDrag = false;

    stackStage.addEventListener('pointerdown', (e) => {
      // Ignore if clicking directly on a pin button
      if (e.target.closest('.work-pin')) return;
      stageDragging = true;
      stageDidDrag = false;
      stageStartY = e.clientY;
      stageStartLevel = currentLevel;
    });

    stackStage.addEventListener('pointermove', (e) => {
      if (!stageDragging) return;
      const dy = e.clientY - stageStartY;
      if (!stageDidDrag && Math.abs(dy) > 10) {
        stageDidDrag = true;
        stackStage.classList.add('is-scrubbing');
      }
      if (!stageDidDrag) return;
      // Dragging finger DOWN brings upper floors down into view (increases level)
      const deltaLevel = dy / 135;
      currentLevel = Math.max(0, Math.min(MAX_LEVEL, stageStartLevel + deltaLevel));
      applyStackLayout(currentLevel);
      updateSliderThumb(currentLevel);
      const nearest = Math.round(currentLevel);
      if (nearest !== activeFloorLevel) {
        activeFloorLevel = nearest;
        updateFooterInfo(activeFloorLevel);
      }
    });

    function endStageDrag() {
      if (!stageDragging) return;
      stageDragging = false;
      if (stageDidDrag) {
        stackStage.classList.remove('is-scrubbing');
        goToFloor(Math.round(currentLevel));
      }
    }

    window.addEventListener('pointerup', endStageDrag);
    window.addEventListener('pointercancel', endStageDrag);

    // 3. Mouse wheel support for desktop/trackpad
    let wheelLock = false;
    stackStage.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaY) < 12) return;
        e.preventDefault();
        if (wheelLock) return;
        wheelLock = true;
        const dir = e.deltaY > 0 ? -1 : 1; // Scroll down = go down a floor
        goToFloor(activeFloorLevel + dir);
        setTimeout(() => {
          wheelLock = false;
        }, 280);
      },
      { passive: false }
    );

    // 4. 3D / Flat view toggle
    btnViewMode.addEventListener('click', () => {
      isFlatMode = !isFlatMode;
      viewModeLabel.textContent = isFlatMode ? 'FLAT' : '3D';
      applyStackLayout(currentLevel);
    });

    // 5. Directory & Sheets
    btnDirectory.addEventListener('click', openDirectory);
    btnCloseDirectory.addEventListener('click', closeAllSheets);
    btnCloseSheet.addEventListener('click', closeAllSheets);
    backdrop.addEventListener('click', closeAllSheets);

    btnPrevWork.addEventListener('click', () => stepWork(-1));
    btnNextWork.addEventListener('click', () => stepWork(1));

    // Swipe down on sheet handle to close
    let sheetStartY = 0;
    sheetDragHandle.addEventListener('pointerdown', (e) => {
      sheetStartY = e.clientY;
    });
    sheetDragHandle.addEventListener('pointerup', (e) => {
      if (e.clientY - sheetStartY > 40) {
        closeAllSheets();
      }
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllSheets();
      } else if (e.key === 'ArrowUp' && !selectedWorkId) {
        goToFloor(activeFloorLevel + 1);
      } else if (e.key === 'ArrowDown' && !selectedWorkId) {
        goToFloor(activeFloorLevel - 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Work Detail Bottom Sheet
     ------------------------------------------------------------------------ */
  function openWorkSheet(workId) {
    const idx = WORKS.findIndex((w) => w.id === workId);
    if (idx === -1) return;
    const work = WORKS[idx];
    selectedWorkId = work.id;

    // Ensure the floor for this work is focused
    const targetLevel = levelById[work.floor];
    if (typeof targetLevel === 'number' && targetLevel !== activeFloorLevel) {
      goToFloor(targetLevel);
    }

    // Highlight active pin
    document.querySelectorAll('.work-pin').forEach((el) => {
      el.classList.toggle('is-selected', el.dataset.workId === work.id);
    });

    const floor = floorByLevel[targetLevel];
    sheetTeamEl.textContent = work.teamLabel.toUpperCase();
    sheetLocationEl.textContent = `${floor ? floor.name.toUpperCase() : 'FLOOR ' + work.floor} · ${work.room.toUpperCase()}`;
    sheetTitleEl.textContent = work.title;
    sheetDescEl.textContent = work.description;

    sheetCreatorsEl.innerHTML = '';
    work.creators.forEach((name) => {
      const li = document.createElement('li');
      li.textContent = name;
      sheetCreatorsEl.appendChild(li);
    });

    sheetCounterEl.textContent = `${idx + 1} / ${WORKS.length}`;

    // Close directory if open
    directorySheet.classList.remove('is-open');
    directorySheet.setAttribute('aria-hidden', 'true');

    // Open work sheet
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      workSheet.classList.add('is-open');
      workSheet.setAttribute('aria-hidden', 'false');
    });
  }

  function stepWork(delta) {
    if (!selectedWorkId) return;
    const idx = WORKS.findIndex((w) => w.id === selectedWorkId);
    const nextIdx = (idx + delta + WORKS.length) % WORKS.length;
    openWorkSheet(WORKS[nextIdx].id);
  }

  /* ------------------------------------------------------------------------
     All Works Directory Sheet
     ------------------------------------------------------------------------ */
  function buildDirectory() {
    directoryListEl.innerHTML = '';

    // Group top-to-bottom: Third Floor down to Ground Floor
    for (let lvl = MAX_LEVEL; lvl >= 0; lvl--) {
      const floor = floorByLevel[lvl];
      const floorWorks = WORKS.filter((w) => w.floor === floor.id);
      if (floorWorks.length === 0) continue;

      const group = document.createElement('div');
      group.className = 'directory-group';

      const heading = document.createElement('h4');
      heading.className = 'directory-floor-heading';
      heading.textContent = `${floor.shortLabel} — ${floor.name}`;
      group.appendChild(heading);

      floorWorks.forEach((work) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'directory-item';
        item.innerHTML = `
          <span class="directory-num">${work.teamNumber}</span>
          <div class="directory-body">
            <p class="directory-title">${escapeHtml(work.title)}</p>
            <p class="directory-meta">${escapeHtml(work.teamLabel)} · ${escapeHtml(work.room)}</p>
            <p class="directory-creators">${escapeHtml(work.creators.join(', '))}</p>
          </div>
        `;
        item.addEventListener('click', () => {
          openWorkSheet(work.id);
        });
        group.appendChild(item);
      });

      directoryListEl.appendChild(group);
    }
  }

  function openDirectory() {
    workSheet.classList.remove('is-open');
    workSheet.setAttribute('aria-hidden', 'true');
    selectedWorkId = null;

    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      directorySheet.classList.add('is-open');
      directorySheet.setAttribute('aria-hidden', 'false');
    });
  }

  function closeAllSheets() {
    if (document.activeElement && (workSheet.contains(document.activeElement) || directorySheet.contains(document.activeElement))) {
      document.activeElement.blur();
    }
    workSheet.classList.remove('is-open');
    workSheet.setAttribute('aria-hidden', 'true');
    directorySheet.classList.remove('is-open');
    directorySheet.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('is-open');
    selectedWorkId = null;

    document.querySelectorAll('.work-pin.is-selected').forEach((el) => {
      el.classList.remove('is-selected');
    });

    setTimeout(() => {
      if (!workSheet.classList.contains('is-open') && !directorySheet.classList.contains('is-open')) {
        backdrop.hidden = true;
      }
    }, 300);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  init();
})();
