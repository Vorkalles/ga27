import { makeDraggable, rectsIntersect } from '../drag.js';

let cleanupFn = null;

const level15 = {
  id: 15,
  title: 'Снеговик не по росту',
  task: 'Слепи идеального снеговика с морковкой!',
  hint: 'Покатай маленький снежок по снегу внизу, чтобы он вырос, поставь его наверх и одолжи морковку с таблички',
  winText: 'Идеальный снеговик слеплен! Указатель, правда, теперь просто "Переулок"',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l15-scene" id="l15-scene">
        <!-- 2.5D Snowy Park background: pines, fence, dusted lamp post -->
        <svg class="l15-park-bg" viewBox="0 0 360 190" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <polygon points="32,76 12,134 52,134" fill="#183463"/>
          <polygon points="312,68 286,134 338,134" fill="#183463"/>
          <polygon points="342,88 324,134 360,134" fill="#12284d"/>
          <!-- Park wooden fence -->
          <rect x="0" y="114" width="360" height="5" fill="#5e3c23" opacity="0.72"/>
          <rect x="0" y="126" width="360" height="5" fill="#4f321c" opacity="0.72"/>
          <!-- Snow-dusted park lamp -->
          <rect x="262" y="54" width="5" height="80" fill="#2c3a54"/>
          <circle cx="264.5" cy="52" r="9" fill="#ffe98a" opacity="0.8"/>
          <path d="M0 132 Q110 112 225 130 T360 122 L360 190 L0 190 Z" fill="#d9eeff" opacity="0.45"/>
        </svg>

        <!-- Easter Egg 1: Fluffy squirrel/titmouse peeking behind pine -->
        <button type="button" class="prop-btn l15-squirrel-btn" id="l15-squirrel" aria-label="Белочка за ёлкой">🐿️</button>

        <!-- Easter Egg 2: Old wooden sled half-buried in snowdrift -->
        <button type="button" class="prop-btn l15-sled-btn" id="l15-sled" aria-label="Старые деревянные санки">🛷</button>

        <!-- Wooden street sign: "Морковный переулок 🥕" (Easter Egg 3 on board tap!) -->
        <div class="l15-signpost">
          <div class="l15-sign-board" id="l15-sign-board">
            <span class="l15-sign-snow" aria-hidden="true"></span>
            <span id="l15-sign-text">Морковный переулок</span>
            <span class="l15-carrot-slot">
              <span class="l15-carrot-ghost" aria-hidden="true">🥕</span>
              <span class="l15-carrot" id="l15-carrot" aria-label="Морковка с указателя">🥕</span>
            </span>
          </div>
          <div class="l15-sign-pole" aria-hidden="true"></div>
        </div>

        <!-- Snowman body in park clearing with branch arms, coal buttons & striped scarf -->
        <div class="l15-park">
          <div class="l15-snowman" id="l15-snowman">
            <div class="l15-head-slot" id="l15-head-slot" aria-label="Место для головы снеговика">
              <div class="l15-bucket-worn" id="l15-bucket-worn" aria-hidden="true">🪣</div>
              <div class="l15-head-placed" id="l15-head-placed">
                <span class="l15-eyes">• •</span>
                <span class="l15-nose" id="l15-nose">🥕</span>
                <span class="l15-smile">◡</span>
              </div>
            </div>
            <div class="l15-scarf" aria-hidden="true"></div>
            <div class="l15-mid-ball">
              <span class="l15-arm l15-arm--l" aria-hidden="true"></span>
              <span class="l15-arm l15-arm--r" aria-hidden="true"></span>
              <span>•</span><span>•</span><span>•</span>
            </div>
            <div class="l15-bot-ball"></div>
            <div class="l15-snowman-shadow" aria-hidden="true"></div>
          </div>

          <!-- Optional bonus draggable bucket hat -->
          <div class="l15-bucket" id="l15-bucket" aria-label="Ведёрко-шапка">🪣</div>
        </div>

        <!-- Bottom snowdrift where player rolls the tiny snowball -->
        <div class="l15-snowdrift" id="l15-snowdrift">
          <span class="l15-roll-hint" id="l15-roll-hint">Покатай снежок по сугробу!</span>
          <div class="l15-snowball" id="l15-snowball" aria-label="Маленький снежок">
            <span class="l15-snowball-inner" id="l15-snowball-inner"></span>
          </div>
        </div>
      </div>
    `;

    const signBoardEl = container.querySelector('#l15-sign-board');
    const signTextEl = container.querySelector('#l15-sign-text');
    const carrotEl = container.querySelector('#l15-carrot');
    const headSlot = container.querySelector('#l15-head-slot');
    const headPlaced = container.querySelector('#l15-head-placed');
    const bucketWornEl = container.querySelector('#l15-bucket-worn');
    const noseEl = container.querySelector('#l15-nose');
    const bucketEl = container.querySelector('#l15-bucket');
    const squirrelBtn = container.querySelector('#l15-squirrel');
    const sledBtn = container.querySelector('#l15-sled');
    const snowdriftEl = container.querySelector('#l15-snowdrift');
    const rollHintEl = container.querySelector('#l15-roll-hint');
    const snowballEl = container.querySelector('#l15-snowball');
    const snowballInner = container.querySelector('#l15-snowball-inner');

    let rollDist = 0;
    let rollAngle = 0;
    let lastClientX = null;
    let lastClientY = null;
    let snowballReady = false;
    let headPlacedDone = false;
    let bucketWorn = false;
    let carrotTaken = false;
    let won = false;
    let lastSnowFx = 0;
    let winTimer = null;

    const REQUIRED_ROLL = 250;

    const bounce = (el) => {
      el.classList.remove('is-prop-hop');
      void el.offsetWidth;
      el.classList.add('is-prop-hop');
    };

    // 3 Easter Eggs (+ interactive bonus bucket!)
    const onSquirrelClick = () => {
      bounce(squirrelBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(squirrelBtn, { type: 'snow', count: 7, spread: 38 });
      const r = squirrelBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.bottom + 8, 'Инспекция качества снеговика');
    };

    const onSledClick = () => {
      bounce(sledBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = sledBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.top, 'Сани ждут ближайшую горку');
    };

    const onSignClick = (e) => {
      if (e.target.closest('#l15-carrot')) return;
      bounce(signBoardEl);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = signBoardEl.getBoundingClientRect();
      ctx.showBubble?.(
        r.left + r.width / 2,
        r.bottom + 10,
        carrotTaken ? 'Пришлось слегка отредактировать карту' : 'Какое вкусное название улицы'
      );
    };

    squirrelBtn.addEventListener('click', onSquirrelClick);
    sledBtn.addEventListener('click', onSledClick);
    signBoardEl.addEventListener('click', onSignClick);

    // Bonus bucket: tap -> clinks; drag onto finished snowman head -> wears it!
    const bucketDrag = makeDraggable(bucketEl, {
      targets: [headSlot],
      snapBack: true,
      threshold: 6,
      onTap() {
        bounce(bucketEl);
        ctx.sfx?.tick?.();
        ctx.haptic.impact('light');
        const r = bucketEl.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2 - 16, r.top, 'Головной убор сезона');
      },
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onEnd({ hitTarget, moved }) {
        if (!moved || !hitTarget || bucketWorn) return false;
        if (!headPlacedDone) {
          ctx.sfx?.tap?.();
          const r = headSlot.getBoundingClientRect();
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Сначала поставь голову снеговику!');
          return false;
        }
        bucketWorn = true;
        bucketEl.classList.add('is-used');
        bucketDrag.setDisabled(true);
        bucketWornEl.classList.add('is-visible');
        ctx.sfx?.snap?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(headSlot, { type: 'star', count: 8, spread: 48 });
        const r = headSlot.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2, r.top - 10, 'Стиль 10 из 10! ✨');
        return true;
      },
    });

    // Step 1 & 2: Roll snowball on snowdrift to grow & rotate, then drop onto headSlot
    const snowballDrag = makeDraggable(snowballEl, {
      targets: [headSlot],
      snapBack: false,
      onStart({ event }) {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
        lastClientX = event.clientX;
        lastClientY = event.clientY;
      },
      onMove({ event, hitTarget }) {
        headSlot.classList.toggle('is-hover', Boolean(hitTarget) && snowballReady);

        if (!snowballReady && lastClientX !== null) {
          const step = Math.hypot(event.clientX - lastClientX, event.clientY - lastClientY);
          const onDrift = rectsIntersect(snowballEl.getBoundingClientRect(), snowdriftEl.getBoundingClientRect(), -18);
          if (onDrift && step > 1) {
            rollDist = Math.min(REQUIRED_ROLL, rollDist + step);
            rollAngle += step * 2.4;
            const ratio = rollDist / REQUIRED_ROLL;
            const size = Math.round(24 + ratio * 32);
            snowballEl.style.width = `${size}px`;
            snowballEl.style.height = `${size}px`;
            snowballInner.style.transform = `rotate(${rollAngle.toFixed(0)}deg)`;

            const now = performance.now();
            if (now - lastSnowFx > 150) {
              lastSnowFx = now;
              ctx.particles?.spawnAt?.(event.clientX, event.clientY, { type: 'snow', count: 4, spread: 24, duration: 480 });
            }

            if (rollDist >= REQUIRED_ROLL) {
              snowballReady = true;
              snowballEl.classList.add('is-ready');
              rollHintEl.textContent = 'Отличный размер! Ставь наверх ⛄';
              ctx.sfx?.snap?.();
              ctx.haptic.impact('medium');
              ctx.particles?.spawnFromElement?.(snowballEl, { type: 'star', count: 8, spread: 44 });
              const r = snowballEl.getBoundingClientRect();
              ctx.showBubble?.(r.left + r.width / 2, r.top, 'Отличный размер! Ставь наверх');
            }
          }
        }
        lastClientX = event.clientX;
        lastClientY = event.clientY;
      },
      onEnd({ hitTarget, reset }) {
        headSlot.classList.remove('is-hover');
        lastClientX = null;
        lastClientY = null;

        if (!hitTarget) return true;

        if (!snowballReady) {
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          const r = headSlot.getBoundingClientRect();
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Слишком маленький! Покатай по сугробу внизу');
          reset(true);
          return true;
        }

        headPlacedDone = true;
        snowballEl.classList.add('is-used');
        snowballDrag.setDisabled(true);
        headSlot.classList.add('is-filled');
        headPlaced.classList.add('is-visible');
        carrotEl.classList.add('is-carrot-hint');
        rollHintEl.textContent = 'Осталась морковка для носа! 🥕';
        ctx.sfx?.snap?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(headSlot, { type: 'star', count: 10, spread: 54 });
        return true;
      },
    });

    // Step 3: Steal carrot right off the wooden street sign -> snowman's face
    const carrotDrag = makeDraggable(carrotEl, {
      targets: [headSlot],
      snapBack: true,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ hitTarget }) {
        headSlot.classList.toggle('is-hover', Boolean(hitTarget) && headPlacedDone);
      },
      onEnd({ hitTarget }) {
        headSlot.classList.remove('is-hover');
        if (!hitTarget || won) return false;
        const r = headSlot.getBoundingClientRect();

        if (!headPlacedDone) {
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Сначала поставь голову снеговику!');
          return false;
        }

        won = true;
        carrotTaken = true;
        carrotEl.classList.add('is-used');
        carrotDrag.setDisabled(true);
        signTextEl.textContent = 'Просто переулок';
        noseEl.classList.add('is-visible');
        ctx.sfx?.merge?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(headSlot, { type: 'star', count: 12, spread: 64 });
        ctx.showBubble?.(r.left + r.width / 2, r.top, 'Красавец! А табличка теперь «Просто переулок» 😄');

        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 850);
        return true;
      },
    });

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      squirrelBtn.removeEventListener('click', onSquirrelClick);
      sledBtn.removeEventListener('click', onSledClick);
      signBoardEl.removeEventListener('click', onSignClick);
      bucketDrag.destroy();
      snowballDrag.destroy();
      carrotDrag.destroy();
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level15;
