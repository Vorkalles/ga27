import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const ELEVATOR_JOKES = [
  'Сказано же, не нажимать!',
  'Лифт ушёл отмечать Новый год',
  'Любопытство сильнее правил, да?',
];

const level12 = {
  id: 12,
  title: 'Правила новогоднего подъезда',
  task: 'Пройди 3 этажа строго по правилам подъезда',
  hint: 'На 3-м этаже все огоньки красные — попробуй стащить зелёный кружок прямо с листочка правил!',
  winText: 'Все правила подъезда соблюдены (с маленьким лайфхаком). Добро пожаловать домой!',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l12-scene" id="l12-scene">
        <!-- Strict 2.5D Hallway: Upper light plaster 0-38%, Teal lower wall 38-77%, Checkered tile floor 77-100% -->
        <div class="l12-bg" aria-hidden="true">
          <div class="l12-wall-upper"></div>
          <div class="l12-wall-lower"></div>
          <div class="l12-tile-floor"></div>
        </div>

        <!-- Floor badge & tinsel on upper wall -->
        <div class="l12-floor-badge" id="l12-floor-badge">Этаж 1 / 3</div>
        <button type="button" class="prop-btn l12-tinsel-btn" id="l12-tinsel" aria-label="Веточка мишуры">✨🎄</button>

        <!-- Wall-mounted metallic elevator panel (right upper wall) -->
        <div class="l12-elevator-panel" aria-label="Настенная панель лифта">
          <span class="l12-elev-screen" id="l12-elev-screen">1</span>
          <button type="button" class="prop-btn l12-elevator-btn" id="l12-elevator-btn" aria-label="Красная кнопка вызова лифта">
            <span class="l12-elev-dot"></span>
          </button>
        </div>

        <!-- Taped paper rules sheet on upper light plaster wall (top: 9-31%) -->
        <div class="l12-rules-paper" id="l12-rules-paper">
          <span class="l12-tape-strip l12-tape-strip--l" aria-hidden="true"></span>
          <span class="l12-tape-strip l12-tape-strip--r" aria-hidden="true"></span>
          <div class="l12-rules-title">📋 Памятка подъезда</div>
          <ol class="l12-rules-list">
            <li>
              Входи в дверь с
              <span class="l12-dot-slot">
                <span class="l12-rule-green-dot" id="l12-rule-green-dot" aria-label="Зелёный огонёк с памятки"></span>
              </span>
              огоньком
            </li>
            <li>Если на коврике кот — сначала погладь его (тап)</li>
            <li>Красную кнопку лифта не нажимать!</li>
          </ol>
        </div>

        <!-- Cast-iron radiator with drying striped mitten mounted on lower teal wall (top: 58-74%) -->
        <button type="button" class="prop-btn l12-radiator-btn" id="l12-radiator" aria-label="Чугунная батарея с варежкой">
          <svg viewBox="0 0 36 52" width="30" height="44" fill="none" aria-hidden="true">
            <rect x="8" y="4" width="18" height="12" rx="5" fill="#e63950"/>
            <rect x="12" y="4" width="4" height="12" fill="#ffe98a"/>
            <rect x="8" y="13" width="18" height="4" rx="2" fill="#fff"/>
            <rect x="4" y="18" width="6" height="30" rx="2" fill="#cfd8e6" stroke="#8596b3" stroke-width="1"/>
            <rect x="14" y="18" width="6" height="30" rx="2" fill="#cfd8e6" stroke="#8596b3" stroke-width="1"/>
            <rect x="24" y="18" width="6" height="30" rx="2" fill="#cfd8e6" stroke="#8596b3" stroke-width="1"/>
          </svg>
        </button>

        <!-- Two Wall-Mounted Paneled Doors (top: 44-78% resting right on wall/floor line) + Lamps (35-42%) + Mats on Floor (79-90%) -->
        <div class="l12-door-station l12-door-station--left">
          <div class="l12-lamp is-red" id="l12-lamp-left"></div>
          <div class="l12-door-wrap">
            <button type="button" class="l12-door" id="l12-door-left" aria-label="Левая дверь">
              <span class="l12-door-panel l12-door-panel--top"></span>
              <span class="l12-door-panel l12-door-panel--bot"></span>
              <span class="l12-door-knob"></span>
            </button>
            <button type="button" class="prop-btn l12-peephole" id="l12-peephole" aria-label="Дверной глазок"></button>
          </div>
          <div class="l12-mat">
            <button type="button" class="prop-btn l12-mat-cat is-hidden" id="l12-mat-cat" aria-label="Кот на коврике">🐱</button>
          </div>
        </div>

        <div class="l12-door-station l12-door-station--right">
          <div class="l12-lamp is-green" id="l12-lamp-right"></div>
          <div class="l12-door-wrap">
            <button type="button" class="l12-door" id="l12-door-right" aria-label="Правая дверь">
              <span class="l12-door-panel l12-door-panel--top"></span>
              <span class="l12-door-panel l12-door-panel--bot"></span>
              <span class="l12-door-knob"></span>
            </button>
            <span class="l12-peephole l12-peephole--deco" aria-hidden="true"></span>
          </div>
          <div class="l12-mat"></div>
        </div>
      </div>
    `;

    const floorBadge = container.querySelector('#l12-floor-badge');
    const elevScreen = container.querySelector('#l12-elev-screen');
    const ruleGreenDot = container.querySelector('#l12-rule-green-dot');
    const elevatorBtn = container.querySelector('#l12-elevator-btn');
    const tinselBtn = container.querySelector('#l12-tinsel');
    const radiatorBtn = container.querySelector('#l12-radiator');
    const peepholeBtn = container.querySelector('#l12-peephole');
    const lampLeft = container.querySelector('#l12-lamp-left');
    const lampRight = container.querySelector('#l12-lamp-right');
    const doorLeft = container.querySelector('#l12-door-left');
    const doorRight = container.querySelector('#l12-door-right');
    const matCatBtn = container.querySelector('#l12-mat-cat');

    let floor = 1;
    let catPetted = false;
    let elevClicks = 0;
    let won = false;
    let winTimer = null;

    const setLamp = (lampEl, isGreen) => {
      lampEl.classList.toggle('is-green', isGreen);
      lampEl.classList.toggle('is-red', !isGreen);
    };

    const renderFloor = () => {
      floorBadge.textContent = `Этаж ${floor} / 3`;
      elevScreen.textContent = String(floor);
      catPetted = false;
      ruleGreenDot.classList.toggle('is-pulse-hint', floor === 3);

      if (floor === 1) {
        setLamp(lampLeft, false);
        setLamp(lampRight, true);
        matCatBtn.classList.add('is-hidden');
      } else if (floor === 2) {
        setLamp(lampLeft, true);
        setLamp(lampRight, false);
        matCatBtn.classList.remove('is-hidden');
        matCatBtn.textContent = '🐱';
      } else {
        setLamp(lampLeft, false);
        setLamp(lampRight, false);
        matCatBtn.classList.add('is-hidden');
      }
    };

    renderFloor();

    const onElevatorClick = () => {
      const joke = ELEVATOR_JOKES[elevClicks % ELEVATOR_JOKES.length];
      elevClicks += 1;
      elevScreen.classList.remove('is-blink');
      void elevScreen.offsetWidth;
      elevScreen.classList.add('is-blink');
      ctx.sfx?.error?.();
      ctx.haptic.impact('light');
      const r = elevatorBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 24, r.bottom + 10, joke);
    };

    const onPeepholeClick = (e) => {
      e.stopPropagation();
      peepholeBtn.classList.remove('is-glow');
      void peepholeBtn.offsetWidth;
      peepholeBtn.classList.add('is-glow');
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(peepholeBtn, { type: 'sparkle', count: 5, colors: ['#ffe98a', '#ffffff'], spread: 24 });
      const r = peepholeBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Там уже вовсю режут оливье!');
    };

    const onRadiatorClick = () => {
      radiatorBtn.classList.remove('is-prop-hop');
      void radiatorBtn.offsetWidth;
      radiatorBtn.classList.add('is-prop-hop');
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(radiatorBtn, { type: 'snow', count: 6, colors: ['#ffffff', '#ffe6cc'], spread: 34 });
      const r = radiatorBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.top, 'Варежка почти высохла');
    };

    const onTinselClick = () => {
      tinselBtn.classList.remove('is-prop-hop');
      void tinselBtn.offsetWidth;
      tinselBtn.classList.add('is-prop-hop');
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(tinselBtn, { type: 'sparkle', count: 7, spread: 36 });
      const r = tinselBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 10, 'Подъездный уют на уровне');
    };

    const onCatClick = () => {
      if (floor !== 2 || catPetted) return;
      catPetted = true;
      matCatBtn.textContent = '😻';
      ctx.sfx?.snap?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(matCatBtn, { type: 'heart', count: 8, spread: 44 });
      const r = matCatBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Мурр! Теперь можно заходить ❤️');
    };

    const handleDoorClick = (side) => {
      if (won) return;
      const doorEl = side === 'left' ? doorLeft : doorRight;
      const lampEl = side === 'left' ? lampLeft : lampRight;
      const isGreen = lampEl.classList.contains('is-green');
      const r = doorEl.getBoundingClientRect();

      if (!isGreen) {
        ctx.sfx?.error?.();
        ctx.haptic.impact('light');
        ctx.showBubble?.(r.left + r.width / 2, r.top, floor === 3 ? 'Огонёк красный... где взять зелёный?' : 'Огонёк красный — туда нельзя!');
        return;
      }

      if (floor === 2 && side === 'left' && !catPetted) {
        ctx.sfx?.error?.();
        ctx.haptic.impact('light');
        ctx.showBubble?.(r.left + r.width / 2, r.top, 'Кот фыркает: «А погладить?!» 😾');
        return;
      }

      ctx.sfx?.snap?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(doorEl, { type: 'star', count: 8, spread: 50 });

      if (floor < 3) {
        floor += 1;
        renderFloor();
        ctx.showBubble?.(r.left + r.width / 2, r.top, `Этаж ${floor}! Смотрим на правила!`);
      } else {
        won = true;
        doorEl.classList.add('is-open');
        ctx.sfx?.merge?.();
        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 550);
      }
    };

    const onLeftDoor = () => handleDoorClick('left');
    const onRightDoor = () => handleDoorClick('right');

    const dotDrag = makeDraggable(ruleGreenDot, {
      targets: [lampLeft, lampRight, doorLeft, doorRight],
      snapBack: true,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onEnd({ hitTarget }) {
        if (!hitTarget || won) return false;
        if (floor < 3) {
          const r = hitTarget.getBoundingClientRect();
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Пока можно пройти по правилам!');
          return false;
        }

        const isLeft = hitTarget === lampLeft || hitTarget === doorLeft;
        const targetLamp = isLeft ? lampLeft : lampRight;
        const targetDoor = isLeft ? doorLeft : doorRight;

        setLamp(targetLamp, true);
        ruleGreenDot.classList.add('is-used');
        dotDrag.setDisabled(true);
        won = true;
        targetDoor.classList.add('is-open');
        ctx.sfx?.merge?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(targetLamp, { type: 'star', count: 12, colors: ['#5ef29d', '#ffe98a', '#ffffff'], spread: 60 });
        const r = targetDoor.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2, r.top, 'Зелёный огонёк есть — проходим! ✨');

        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 720);
        return true;
      },
    });

    elevatorBtn.addEventListener('click', onElevatorClick);
    peepholeBtn.addEventListener('click', onPeepholeClick);
    radiatorBtn.addEventListener('click', onRadiatorClick);
    tinselBtn.addEventListener('click', onTinselClick);
    matCatBtn.addEventListener('click', onCatClick);
    doorLeft.addEventListener('click', onLeftDoor);
    doorRight.addEventListener('click', onRightDoor);

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      elevatorBtn.removeEventListener('click', onElevatorClick);
      peepholeBtn.removeEventListener('click', onPeepholeClick);
      radiatorBtn.removeEventListener('click', onRadiatorClick);
      tinselBtn.removeEventListener('click', onTinselClick);
      matCatBtn.removeEventListener('click', onCatClick);
      doorLeft.removeEventListener('click', onLeftDoor);
      doorRight.removeEventListener('click', onRightDoor);
      dotDrag.destroy();
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level12;
