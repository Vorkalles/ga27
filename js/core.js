import sfx from './sfx.js';
import particles from './particles.js';
import level1 from './levels/level1.js';
import level2 from './levels/level2.js';
import level3 from './levels/level3.js';
import level4 from './levels/level4.js';
import level5 from './levels/level5.js';
import level6 from './levels/level6.js';
import level7 from './levels/level7.js';
import finale from './finale.js';

const STORAGE_KEY = 'ny_perepoloh_progress_v1';
const LEVELS = [level1, level2, level3, level4, level5, level6, level7];
const TOTAL_PLANNED_LEVELS = LEVELS.length;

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
  // Keep max 2 bubbles on screen so rapid taps stay crisp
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
// LocalStorage State
// ==========================================
const defaultState = () => ({
  currentLevelIndex: 0,
  completedLevels: [],
  selectedCoupon: null,
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      currentLevelIndex: Number.isInteger(parsed.currentLevelIndex) ? parsed.currentLevelIndex : 0,
      completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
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
};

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
  const hasProgress = state.currentLevelIndex > 0 || state.completedLevels.length > 0;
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
  unmountActiveLevel();
  unmountFinale();

  showScreen(dom.screenFinale);
  finaleMounted = true;
  finale.mount(dom.screenFinale, {
    haptic,
    sfx,
    particles,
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
      startLevel(0);
    },
  });
}

function startLevel(index) {
  hideHint();
  hideWinModal();
  unmountActiveLevel();
  unmountFinale();

  if (index >= LEVELS.length) {
    openFinale();
    return;
  }

  const safeIndex = Math.max(0, Math.min(index, LEVELS.length - 1));
  const level = LEVELS[safeIndex];
  activeLevel = level;
  levelCompletedLock = false;

  state.currentLevelIndex = safeIndex;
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
      state.currentLevelIndex = safeIndex + 1;
      saveState(state);

      if (options.skipModal || !level.winText) {
        startLevel(state.currentLevelIndex);
      } else {
        showWinModal(level.winText);
      }
    },
  };

  level.mount(dom.gameStage, ctx);
}

function resetAllProgress(keepCoupon = false) {
  state.currentLevelIndex = 0;
  state.completedLevels = [];
  if (!keepCoupon) {
    state.selectedCoupon = null;
  }
  saveState(state);
  updateStartScreen();
}

function bindEvents() {
  // Unlock Web Audio on first user interaction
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
    if (state.currentLevelIndex >= LEVELS.length) {
      openFinale();
    } else {
      startLevel(state.currentLevelIndex);
    }
  });

  dom.btnResetStart.addEventListener('click', () => {
    sfx.tap();
    haptic.impact('light');
    resetAllProgress(false);
    startLevel(0);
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
    const currentIdx = LEVELS.indexOf(activeLevel);
    startLevel(currentIdx >= 0 ? currentIdx : 0);
  });

  dom.btnNextLevel.addEventListener('click', () => {
    sfx.tap();
    haptic.impact('light');
    hideWinModal();
    startLevel(state.currentLevelIndex);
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
