import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const BALL_PALETTES = {
  purple: { fill: '#9b59ff', dark: '#5e24b8', shine: '#e0c7ff' },
  blue: { fill: '#2e90ff', dark: '#134eb3', shine: '#b5dcff' },
  yellow: { fill: '#ffd43b', dark: '#c98a00', shine: '#fff3b8' },
  red: { fill: '#f24c5c', dark: '#a61b2b', shine: '#ffc2c8' },
  green: { fill: '#22c96c', dark: '#117a3f', shine: '#b8ffd6' },
};

function renderBallSVG(colorKey) {
  const p = BALL_PALETTES[colorKey];
  const gradId = `ballGrad_${colorKey}_${Math.random().toString(36).slice(2, 7)}`;
  return `
    <svg class="l4-ball-svg" viewBox="0 0 56 64" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="${gradId}" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stop-color="${p.shine}"/>
          <stop offset="35%" stop-color="${p.fill}"/>
          <stop offset="100%" stop-color="${p.dark}"/>
        </radialGradient>
      </defs>
      <path d="M28 4 C24 4 23 8 25 11" stroke="#ffd56b" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="22" y="10" width="12" height="6" rx="2.5" fill="#f0b63e"/>
      <circle cx="28" cy="38" r="22" fill="url(#${gradId})" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>
      <ellipse cx="20" cy="30" rx="5.5" ry="3.2" transform="rotate(-28 20 30)" fill="#ffffff" opacity="0.52"/>
    </svg>
  `;
}

function renderPineconeSVG() {
  return `
    <svg class="l4-ball-svg" viewBox="0 0 56 64" fill="none" aria-hidden="true">
      <path d="M28 4 C24 4 23 8 25 11" stroke="#ffd56b" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="23" y="10" width="10" height="5" rx="2" fill="#e5b34c"/>
      <ellipse cx="28" cy="38" rx="16" ry="21" fill="#7c4c27" stroke="#b07645" stroke-width="1.5"/>
      <path d="M16 30 Q28 38 40 30 M14 40 Q28 48 42 40 M18 49 Q28 55 38 49" stroke="#472811" stroke-width="2.2" fill="none"/>
      <path d="M20 23 Q28 28 36 23" stroke="#d9b38c" stroke-width="1.8" fill="none" opacity="0.65"/>
    </svg>
  `;
}

const level4 = {
  id: 4,
  title: 'Ёлка по канону',
  task: 'Повесь на ёлку только шары цветов Перпл и Яшел',
  hint: 'Перпл — это фиолетовый, яшел — зелёный. Вспомни уроки рисования: как получить зелёный?',
  winText: 'Перпл и яшел на месте. Рахмат за идеальный вкус',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l4-scene">
        <div class="lvl-bubble-slot">
          <div class="lvl-bubble" id="l4-bubble" aria-live="polite"></div>
        </div>

        <!-- Corner CSS fireplace -->
        <button type="button" class="prop-btn l4-fireplace-btn" id="l4-fireplace" aria-label="Уютный камин">
          <svg viewBox="0 0 68 72" width="64" height="68" fill="none" aria-hidden="true">
            <rect x="4" y="14" width="60" height="54" rx="5" fill="#6b3428" stroke="#99513f" stroke-width="2"/>
            <rect x="0" y="10" width="68" height="8" rx="3" fill="#8f5436" stroke="#b87854" stroke-width="1.5"/>
            <path d="M16 68 L16 38 Q34 24 52 38 L52 68 Z" fill="#1b1218"/>
            <path class="l4-flame" d="M25 65 C22 54 29 44 34 38 C39 44 46 54 43 65 Z" fill="#ff7a1a"/>
            <path class="l4-flame" d="M29 65 C28 57 32 50 34 46 C37 50 40 57 39 65 Z" fill="#ffe066" style="animation-delay:0.25s"/>
          </svg>
        </button>

        <div class="l4-tree-area">
          <svg class="l4-tree-svg" viewBox="0 0 240 270" fill="none" aria-label="Новогодняя ёлка">
            <ellipse cx="120" cy="248" rx="84" ry="14" fill="rgba(210, 232, 255, 0.2)"/>
            <rect x="108" y="212" width="24" height="36" rx="5" fill="#6f4324"/>
            <polygon points="120,44 68,116 172,116" fill="#1e7d54"/>
            <polygon points="120,84 52,168 188,168" fill="#176644"/>
            <polygon points="120,126 36,220 204,220" fill="#125236"/>
            <path d="M74 114 Q120 132 166 114" stroke="#ffd56b" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
            <path d="M58 164 Q120 184 182 164" stroke="#ffd56b" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
            <circle cx="96" cy="119" r="3" fill="#fff099"/>
            <circle cx="144" cy="119" r="3" fill="#ff9bb3"/>
            <circle cx="88" cy="171" r="3" fill="#7ce8ff"/>
            <circle cx="152" cy="171" r="3" fill="#fff099"/>
          </svg>

          <!-- Clickable golden star -->
          <button type="button" class="prop-btn l4-star-btn" id="l4-star" aria-label="Звезда на ёлке">
            <svg viewBox="0 0 46 46" width="42" height="42" fill="none" aria-hidden="true">
              <polygon points="23,3 28.5,16 42,17.2 31.6,26.4 34.8,40 23,32.6 11.2,40 14.4,26.4 4,17.2 17.5,16" fill="#ffd56b" stroke="#fff4bf" stroke-width="1.4"/>
            </svg>
          </button>

          <div class="l4-slot l4-slot--1" data-slot="0" aria-label="Слот на ёлке 1"></div>
          <div class="l4-slot l4-slot--2" data-slot="1" aria-label="Слот на ёлке 2"></div>
        </div>

        <!-- Wooden toy crate -->
        <div class="l4-tray" id="l4-tray">
          <div class="l4-ball" data-color="purple" aria-label="Фиолетовый шар">${renderBallSVG('purple')}</div>
          <div class="l4-ball" data-color="blue" aria-label="Синий шар">${renderBallSVG('blue')}</div>
          <div class="l4-ball" data-color="yellow" aria-label="Жёлтый шар">${renderBallSVG('yellow')}</div>
          <div class="l4-ball" data-color="red" aria-label="Красный шар">${renderBallSVG('red')}</div>
          <div class="l4-ball" data-color="pinecone" id="l4-pinecone" aria-label="Шишка">${renderPineconeSVG()}</div>
          <div class="l4-ball is-hidden-ball" data-color="green" id="l4-green-ball" aria-label="Зелёный шар">${renderBallSVG('green')}</div>
        </div>
      </div>
    `;

    const bubbleEl = container.querySelector('#l4-bubble');
    const fireplaceBtn = container.querySelector('#l4-fireplace');
    const starBtn = container.querySelector('#l4-star');
    const slots = Array.from(container.querySelectorAll('.l4-slot'));
    const purpleEl = container.querySelector('[data-color="purple"]');
    const blueEl = container.querySelector('[data-color="blue"]');
    const yellowEl = container.querySelector('[data-color="yellow"]');
    const redEl = container.querySelector('[data-color="red"]');
    const pineconeEl = container.querySelector('#l4-pinecone');
    const greenEl = container.querySelector('#l4-green-ball');

    let bubbleTimer = null;
    let winTimer = null;
    let mergedGreen = false;
    let placedCount = 0;
    const filledSlots = new Set();
    const draggables = [];

    const showBubble = (text) => {
      bubbleEl.textContent = text;
      bubbleEl.classList.add('is-visible');
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        bubbleEl.classList.remove('is-visible');
      }, 2200);
    };

    const onFireplaceClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = fireplaceBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 12, r.top, 'Уют +100 🔥');
      ctx.particles?.spawnFromElement?.(fireplaceBtn, {
        type: 'sparkle',
        count: 8,
        colors: ['#ff8826', '#ffe066', '#ff5733'],
        spread: 44,
      });
    };

    const onStarClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = starBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top + 8, '6 звёзд из 5 ⭐');
      ctx.particles?.spawnFromElement?.(starBtn, { type: 'star', count: 8, spread: 48 });
    };

    fireplaceBtn.addEventListener('click', onFireplaceClick);
    starBtn.addEventListener('click', onStarClick);

    const getEmptySlots = () => slots.filter((s) => !filledSlots.has(s));
    const clearHover = () => slots.forEach((s) => s.classList.remove('is-hover'));

    const placeCanonicalBall = (ballEl, dragCtrl, slotEl, colorKey) => {
      filledSlots.add(slotEl);
      slotEl.innerHTML = renderBallSVG(colorKey);
      slotEl.classList.add('is-filled');
      ballEl.classList.add('is-hidden-ball');
      dragCtrl.setDisabled(true);
      placedCount += 1;
      ctx.sfx?.snap?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(slotEl, {
        type: 'star',
        count: 9,
        colors: colorKey === 'purple' ? ['#c49bff', '#9b59ff', '#ffffff'] : ['#7cff9b', '#22c96c', '#ffe98a'],
        spread: 50,
      });

      if (placedCount >= 2) {
        showBubble('Перпл и яшел на месте! ✨');
        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 520);
      } else {
        showBubble(colorKey === 'purple' ? 'Перпл на месте! Остался яшел' : 'Яшел на месте! Остался перпл');
      }
    };

    const triggerGreenMerge = () => {
      if (mergedGreen) return;
      mergedGreen = true;
      blueEl.classList.add('is-hidden-ball');
      yellowEl.classList.add('is-hidden-ball');
      blueDrag.setDisabled(true);
      yellowDrag.setDisabled(true);

      greenEl.classList.remove('is-hidden-ball');
      greenEl.classList.add('is-merge-glow');
      ctx.sfx?.merge?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(greenEl, {
        type: 'sparkle',
        count: 12,
        colors: ['#7cff9b', '#22c96c', '#d4ff66', '#ffffff'],
        spread: 60,
      });
      showBubble('Синий + жёлтый = яшел! ✨');
    };

    const bindCanonical = (el, colorKey) => {
      const ctrl = makeDraggable(el, {
        targets: () => getEmptySlots(),
        snapBack: true,
        onStart() {
          ctx.sfx?.drag?.();
          ctx.haptic.impact('light');
        },
        onMove({ hitTarget }) {
          clearHover();
          if (hitTarget) hitTarget.classList.add('is-hover');
        },
        onEnd({ hitTarget }) {
          clearHover();
          if (!hitTarget) return false;
          placeCanonicalBall(el, ctrl, hitTarget, colorKey);
          return true;
        },
      });
      draggables.push(ctrl);
      return ctrl;
    };

    bindCanonical(purpleEl, 'purple');
    bindCanonical(greenEl, 'green');

    const blueDrag = makeDraggable(blueEl, {
      targets: () => (mergedGreen ? getEmptySlots() : [yellowEl, ...getEmptySlots()]),
      snapBack: true,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ hitTarget }) {
        clearHover();
        if (hitTarget && hitTarget.classList.contains('l4-slot')) hitTarget.classList.add('is-hover');
      },
      onEnd({ hitTarget }) {
        clearHover();
        if (!hitTarget) return false;
        if (hitTarget === yellowEl && !mergedGreen) {
          triggerGreenMerge();
          return true;
        }
        ctx.sfx?.error?.();
        ctx.haptic.impact('light');
        showBubble('Не по канону!');
        return false;
      },
    });
    draggables.push(blueDrag);

    const yellowDrag = makeDraggable(yellowEl, {
      targets: () => (mergedGreen ? getEmptySlots() : [blueEl, ...getEmptySlots()]),
      snapBack: true,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ hitTarget }) {
        clearHover();
        if (hitTarget && hitTarget.classList.contains('l4-slot')) hitTarget.classList.add('is-hover');
      },
      onEnd({ hitTarget }) {
        clearHover();
        if (!hitTarget) return false;
        if (hitTarget === blueEl && !mergedGreen) {
          triggerGreenMerge();
          return true;
        }
        ctx.sfx?.error?.();
        ctx.haptic.impact('light');
        showBubble('Не по канону!');
        return false;
      },
    });
    draggables.push(yellowDrag);

    const redDrag = makeDraggable(redEl, {
      targets: () => getEmptySlots(),
      snapBack: true,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ hitTarget }) {
        clearHover();
        if (hitTarget) hitTarget.classList.add('is-hover');
      },
      onEnd({ hitTarget }) {
        clearHover();
        if (hitTarget) {
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          showBubble('Не по канону!');
        }
        return false;
      },
    });
    draggables.push(redDrag);

    const pineconeDrag = makeDraggable(pineconeEl, {
      targets: () => getEmptySlots(),
      snapBack: true,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ hitTarget }) {
        clearHover();
        if (hitTarget) hitTarget.classList.add('is-hover');
      },
      onEnd({ hitTarget }) {
        clearHover();
        if (hitTarget) {
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          showBubble('Красиво, но не по канону!');
        }
        return false;
      },
    });
    draggables.push(pineconeDrag);

    cleanupFn = () => {
      if (bubbleTimer) clearTimeout(bubbleTimer);
      if (winTimer) clearTimeout(winTimer);
      fireplaceBtn.removeEventListener('click', onFireplaceClick);
      starBtn.removeEventListener('click', onStarClick);
      draggables.forEach((d) => d.destroy());
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level4;
