import sfx from './sfx.js';
import particles from './particles.js';
import level1 from './levels/level1.js';
import level2 from './levels/level2.js';
import level3 from './levels/level3.js';
import level4 from './levels/level4.js';
import level5 from './levels/level5.js';
import level6 from './levels/level6.js';
import level7 from './levels/level7.js';
import level8 from './levels/level8.js';
import level9 from './levels/level9.js';
import level10 from './levels/level10.js';
import level11 from './levels/level11.js';
import level12 from './levels/level12.js';
import level13 from './levels/level13.js';
import level14 from './levels/level14.js';
import level15 from './levels/level15.js';
import level16 from './levels/level16.js';
import level17 from './levels/level17.js';
import level18 from './levels/level18.js';
import level19 from './levels/level19.js';
import level20 from './levels/level20.js';
import finale from './finale.js';

const STORAGE_KEY = 'ny_perepoloh_progress_v2';
const TOTAL_PLANNED_LEVELS = 20;

const REGISTERED_LEVELS = [
  level1,
  level2,
  level3,
  level4,
  level5,
  level6,
  level7,
  level8,
  level9,
  level10,
  level11,
  level12,
  level13,
  level14,
  level15,
  level16,
  level17,
  level18,
  level19,
  level20,
];

const LEVELS_BY_ID = new Map(REGISTERED_LEVELS.map((lvl) => [lvl.id, lvl]));
const AVAILABLE_IDS = REGISTERED_LEVELS.map((lvl) => lvl.id);

// ==========================================
// Safe Telegram WebApp Wrapper
// ==========================================
function getTelegramWebApp() {
  try {
    return window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  } catch {
    return null;
  }
}

const haptic = {
  impact(style = 'light') {
    const tg = getTelegramWebApp();
    try {
      tg?.HapticFeedback?.impactOccurred?.(style);
    } catch {
      // Safe no-op outside Telegram
    }
  },
  selection() {
    const tg = getTelegramWebApp();
    try {
      tg?.HapticFeedback?.selectionChanged?.();
    } catch {
      // Safe no-op outside Telegram
    }
  },
  success() {
    const tg = getTelegramWebApp();
    try {
      tg?.HapticFeedback?.notificationOccurred?.('success');
    } catch {
      // Safe no-op outside Telegram
    }
  },
};

function initTelegram() {
  const tg = getTelegramWebApp();
  if (!tg) return;
  try {
    tg.ready?.();
    tg.expand?.();
    if (typeof tg.disableVerticalSwipes === 'function') {
      tg.disableVerticalSwipes();
    }
  } catch {
    // Ignore errors in older Telegram clients
  }
}

// ==========================================
// Floating Reaction Bubble Helper
// ==========================================
let bubbleLayer = null;

function ensureBubbleLayer() {
  if (bubbleLayer && document.body.contains(bubbleLayer)) return bubbleLayer;
  bubbleLayer = document.createElement('div');
  bubbleLayer.className = 'floating-bubble-layer';
  document.body.appendChild(bubbleLayer);
  return bubbleLayer;
}

function clearFloatingBubbles() {
  if (bubbleLayer) bubbleLayer.innerHTML = '';
}

function showBubble(x, y, text) {
  if (!text) return;
  const layer = ensureBubbleLayer();
  while (layer.children.length >= 2) {
    layer.firstElementChild.remove();
  }

  const el = document.createElement('div');
  el.className = 'floating-bubble';
  el.textContent = text;

  const vw = window.innerWidth || 360;
  const clampedX = Math.max(96, Math.min(vw - 96, x));
  const clampedY = Math.max(66, Math.min((window.innerHeight || 740) - 70, y - 16));

  el.style.left = `${clampedX}px`;
  el.style.top = `${clampedY}px`;
  layer.appendChild(el);

  requestAnimationFrame(() => {
    el.classList.add('is-visible');
  });

  setTimeout(() => {
    el.classList.remove('is-visible');
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 260);
  }, 1800);
}

// ==========================================
// PWA Service Worker Registration
// ==========================================
function initPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Offline / unsupported environment fallback
      });
    });
  }
}

// ==========================================
// LocalStorage State (Level ID-based)
// ==========================================
const defaultState = () => ({
  currentLevelId: AVAILABLE_IDS[0],
  completedLevels: [],
  finishedFinale: false,
  selectedCoupon: null,
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('ny_perepoloh_progress_v1');
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);

    const completed = Array.isArray(parsed.completedLevels)
      ? parsed.completedLevels.filter((id) => LEVELS_BY_ID.has(id))
      : [];

    let currentLevelId = AVAILABLE_IDS[0];
    if (Number.isInteger(parsed.currentLevelId) && LEVELS_BY_ID.has(parsed.currentLevelId)) {
      currentLevelId = parsed.currentLevelId;
    } else if (Number.isInteger(parsed.currentLevelIndex)) {
      currentLevelId = AVAILABLE_IDS[Math.max(0, Math.min(parsed.currentLevelIndex, AVAILABLE_IDS.length - 1))];
    }

    return {
      currentLevelId,
      completedLevels: completed,
      finishedFinale: Boolean(parsed.finishedFinale),
      selectedCoupon: typeof parsed.selectedCoupon === 'string' ? parsed.selectedCoupon : null,
    };
  } catch {
    return defaultState();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / private mode issues
  }
}

// ==========================================
// Background Snowflakes
// ==========================================
function createSnow() {
  const layer = document.getElementById('snow-layer');
  if (!layer) return;

  const count = 24;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    const size = 2.5 + Math.random() * 4;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = `${0.25 + Math.random() * 0.55}`;
    flake.style.animationDuration = `${7 + Math.random() * 9}s`;
    flake.style.animationDelay = `${-Math.random() * 14}s`;
    flake.style.setProperty('--drift', `${(Math.random() * 26 - 13).toFixed(1)}px`);
    fragment.appendChild(flake);
  }
  layer.appendChild(fragment);
}

// ==========================================
// Core App Controller
// ==========================================
const state = loadState();
let activeLevel = null;
let finaleMounted = false;
let levelCompletedLock = false;
let hintTimer = null;

const dom = {
  screenStart: document.getElementById('screen-start'),
  screenGame: document.getElementById('screen-game'),
  screenFinale: document.getElementById('screen-finale'),
  btnStart: document.getElementById('btn-start'),
  btnResetStart: document.getElementById('btn-reset-start'),
  hudLevel: document.getElementById('hud-level'),
  hudTitle: document.getElementById('hud-title'),
  btnMap: document.getElementById('btn-map'),
  btnSound: document.getElementById('btn-sound'),
  btnHint: document.getElementById('btn-hint'),
  btnRestart: document.getElementById('btn-restart'),
  taskText: document.getElementById('task-text'),
  gameStage: document.getElementById('game-stage'),
  hintToast: document.getElementById('hint-toast'),
  hintToastText: document.getElementById('hint-toast-text'),
  btnHintClose: document.getElementById('btn-hint-close'),
  modalWin: document.getElementById('modal-win'),
  winText: document.getElementById('win-text'),
  btnNextLevel: document.getElementById('btn-next-level'),
  modalMap: document.getElementById('modal-map'),
  btnMapClose: document.getElementById('btn-map-close'),
  levelMapGrid: document.getElementById('level-map-grid'),
};

function getFrontierLevelId() {
  for (const id of AVAILABLE_IDS) {
    if (!state.completedLevels.includes(id)) return id;
  }
  return AVAILABLE_IDS[AVAILABLE_IDS.length - 1];
}

function getNextLevelId(currentId) {
  const idx = AVAILABLE_IDS.indexOf(currentId);
  if (idx === -1 || idx + 1 >= AVAILABLE_IDS.length) return null;
  return AVAILABLE_IDS[idx + 1];
}

function updateSoundButton() {
  if (!dom.btnSound) return;
  const muted = sfx.isMuted();
  dom.btnSound.textContent = muted ? '🔇' : '🔊';
  dom.btnSound.setAttribute('aria-pressed', muted ? 'true' : 'false');
}

function showScreen(screenEl) {
  [dom.screenStart, dom.screenGame, dom.screenFinale].forEach((el) => {
    el.classList.toggle('is-active', el === screenEl);
  });
}

function updateStartScreen() {
  const hasProgress = state.completedLevels.length > 0 || state.currentLevelId > 1 || state.finishedFinale;
  dom.btnStart.textContent = hasProgress ? 'Продолжить' : 'Начать';
  dom.btnResetStart.classList.toggle('is-hidden', !hasProgress);
}

function hideHint() {
  if (hintTimer) {
    clearTimeout(hintTimer);
    hintTimer = null;
  }
  dom.hintToast.classList.remove('is-visible');
}

function showHint(text) {
  dom.hintToastText.textContent = text;
  dom.hintToast.classList.add('is-visible');
  if (hintTimer) clearTimeout(hintTimer);
  hintTimer = setTimeout(hideHint, 6500);
}

function hideWinModal() {
  dom.modalWin.classList.remove('is-open');
  dom.modalWin.setAttribute('aria-hidden', 'true');
}

function showWinModal(text) {
  dom.winText.textContent = text;
  dom.modalWin.classList.add('is-open');
  dom.modalWin.setAttribute('aria-hidden', 'false');
}

function hideMapModal() {
  dom.modalMap.classList.remove('is-open');
  dom.modalMap.setAttribute('aria-hidden', 'true');
}

function renderLevelMap() {
  const frontierId = getFrontierLevelId();
  const activeId = activeLevel ? activeLevel.id : state.currentLevelId;

  let html = '';
  for (let num = 1; num <= TOTAL_PLANNED_LEVELS; num += 1) {
    const exists = LEVELS_BY_ID.has(num);
    const isCompleted = state.completedLevels.includes(num);
    const isCurrent = num === activeId;
    const isUnlocked = exists && (isCompleted || num === frontierId || isCurrent);

    let statusClass = 'is-locked';
    let badge = '🔒';
    if (isCurrent) {
      statusClass = isCompleted ? 'is-current is-completed' : 'is-current';
      badge = isCompleted ? '✓' : '★';
    } else if (isCompleted) {
      statusClass = 'is-completed';
      badge = '✓';
    } else if (isUnlocked) {
      statusClass = 'is-unlocked';
      badge = '▶';
    }

    const title = exists ? LEVELS_BY_ID.get(num).title : 'Скоро';
    html += `
      <button
        type="button"
        class="map-tile ${statusClass}"
        data-level-id="${num}"
        ${isUnlocked ? '' : 'disabled'}
        title="${title}"
        aria-label="Уровень ${num}: ${title}"
      >
        <span class="map-tile__num">${num}</span>
        <span class="map-tile__badge" aria-hidden="true">${badge}</span>
      </button>
    `;
  }
  dom.levelMapGrid.innerHTML = html;
}

function openMapModal() {
  hideHint();
  renderLevelMap();
  dom.modalMap.classList.add('is-open');
  dom.modalMap.setAttribute('aria-hidden', 'false');
}

function unmountActiveLevel() {
  if (activeLevel && typeof activeLevel.unmount === 'function') {
    try {
      activeLevel.unmount();
    } catch {
      // Safeguard cleanup
    }
  }
  activeLevel = null;
  clearFloatingBubbles();
  dom.gameStage.innerHTML = '';
}

function unmountFinale() {
  if (finaleMounted && typeof finale.unmount === 'function') {
    try {
      finale.unmount();
    } catch {
      // Safeguard cleanup
    }
  }
  finaleMounted = false;
  dom.screenFinale.innerHTML = '';
}

function openFinale() {
  hideHint();
  hideWinModal();
  hideMapModal();
  unmountActiveLevel();
  unmountFinale();

  state.finishedFinale = true;
  saveState(state);

  showScreen(dom.screenFinale);
  finaleMounted = true;
  finale.mount(dom.screenFinale, {
    haptic,
    sfx,
    particles,
    openMap: openMapModal,
    getSelectedCoupon: () => state.selectedCoupon,
    saveCoupon(couponId) {
      state.selectedCoupon = couponId;
      saveState(state);
    },
    replay() {
      sfx.tap();
      haptic.impact('light');
      unmountFinale();
      resetAllProgress(false);
      startLevel(1);
    },
  });
}

function startLevel(levelId) {
  hideHint();
  hideWinModal();
  hideMapModal();
  unmountActiveLevel();
  unmountFinale();

  if (levelId === null || levelId === undefined) {
    openFinale();
    return;
  }

  const level = LEVELS_BY_ID.get(levelId) || LEVELS_BY_ID.get(AVAILABLE_IDS[0]);
  activeLevel = level;
  levelCompletedLock = false;

  state.currentLevelId = level.id;
  state.finishedFinale = false;
  saveState(state);

  dom.hudLevel.textContent = `${level.id} / ${TOTAL_PLANNED_LEVELS}`;
  dom.hudTitle.textContent = level.title;
  dom.taskText.textContent = level.task;

  showScreen(dom.screenGame);

  const ctx = {
    haptic,
    sfx,
    particles,
    showBubble,
    taskEl: dom.taskText,
    stageEl: dom.gameStage,
    saveCoupon(couponId) {
      state.selectedCoupon = couponId;
      saveState(state);
    },
    completeLevel(options = {}) {
      if (levelCompletedLock || activeLevel !== level) return;
      levelCompletedLock = true;
      hideHint();
      haptic.success();
      sfx.win();

      if (!state.completedLevels.includes(level.id)) {
        state.completedLevels.push(level.id);
      }

      const nextId = getNextLevelId(level.id);
      if (nextId !== null) {
        state.currentLevelId = nextId;
      } else {
        state.finishedFinale = true;
      }
      saveState(state);

      if (options.skipModal || !level.winText) {
        startLevel(nextId);
      } else {
        showWinModal(level.winText);
      }
    },
  };

  level.mount(dom.gameStage, ctx);
}

function resetAllProgress(keepCoupon = false) {
  state.currentLevelId = AVAILABLE_IDS[0];
  state.completedLevels = [];
  state.finishedFinale = false;
  if (!keepCoupon) {
    state.selectedCoupon = null;
  }
  saveState(state);
  updateStartScreen();
}

function bindEvents() {
  const unlockOnce = () => {
    sfx.unlock();
    window.removeEventListener('pointerdown', unlockOnce);
    window.removeEventListener('click', unlockOnce);
  };
  window.addEventListener('pointerdown', unlockOnce, { passive: true });
  window.addEventListener('click', unlockOnce, { passive: true });

  dom.btnStart.addEventListener('click', () => {
    sfx.tap();
    haptic.impact('light');
    if (state.finishedFinale) {
      openFinale();
    } else {
      startLevel(state.currentLevelId);
    }
  });

  dom.btnResetStart.addEventListener('click', () => {
    sfx.tap();
    haptic.impact('light');
    resetAllProgress(false);
    startLevel(1);
  });

  dom.btnMap.addEventListener('click', () => {
    sfx.tap();
    haptic.impact('light');
    openMapModal();
  });

  dom.btnMapClose.addEventListener('click', () => {
    sfx.tap();
    haptic.impact('light');
    hideMapModal();
  });

  dom.modalMap.addEventListener('click', (e) => {
    if (e.target === dom.modalMap) {
      hideMapModal();
    }
  });

  dom.levelMapGrid.addEventListener('click', (e) => {
    const tile = e.target.closest('.map-tile');
    if (!tile || tile.disabled) return;
    const id = Number(tile.dataset.levelId);
    if (!LEVELS_BY_ID.has(id)) return;
    sfx.tap();
    haptic.impact('light');
    startLevel(id);
  });

  dom.btnSound.addEventListener('click', () => {
    const nowMuted = sfx.toggleMute();
    updateSoundButton();
    haptic.impact('light');
    if (!nowMuted) sfx.tap();
  });

  dom.btnHint.addEventListener('click', () => {
    if (!activeLevel) return;
    sfx.tap();
    haptic.impact('light');
    if (dom.hintToast.classList.contains('is-visible')) {
      hideHint();
    } else {
      showHint(activeLevel.hint);
    }
  });

  dom.btnHintClose.addEventListener('click', () => {
    sfx.tap();
    haptic.impact('light');
    hideHint();
  });

  dom.btnRestart.addEventListener('click', () => {
    if (!activeLevel) return;
    sfx.tap();
    haptic.impact('medium');
    startLevel(activeLevel.id);
  });

  dom.btnNextLevel.addEventListener('click', () => {
    sfx.tap();
    haptic.impact('light');
    hideWinModal();
    if (state.finishedFinale) {
      openFinale();
    } else {
      startLevel(state.currentLevelId);
    }
  });
}

// Boot
initTelegram();
initPWA();
createSnow();
updateSoundButton();
bindEvents();
updateStartScreen();
showScreen(dom.screenStart);
