import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const level10 = {
  id: 10,
  title: 'Гирлянда на высоте',
  task: 'Почини и повесь праздничную гирлянду!',
  hint: 'Подложи облачко под лестницу, открой рюкзак, открути щиток отвёрткой, соедини провода и угости героя напитком',
  winText: 'Инженерный гений 10 из 10. Гирлянда сияет на весь район!',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l10-scene" id="l10-scene">
        <!-- 2.5D Night sky, distant city skyline, brick eaves, balcony railing & tiled floor -->
        <div class="l10-bg" aria-hidden="true">
          <div class="l10-sky">
            <!-- Brick cornice strip at very top -->
            <svg class="l10-brick-cornice" viewBox="0 0 360 36" preserveAspectRatio="none" fill="none">
              <defs>
                <pattern id="l10Brick" width="24" height="12" patternUnits="userSpaceOnUse">
                  <rect width="24" height="12" fill="#5e2d2c"/>
                  <rect x="0" y="0" width="22" height="5" fill="#783c38"/>
                  <rect x="12" y="6" width="12" height="5" fill="#6b3431"/>
                  <rect x="0" y="6" width="10" height="5" fill="#6b3431"/>
                </pattern>
              </defs>
              <rect width="360" height="26" fill="url(#l10Brick)"/>
              <path d="M0 24 Q90 32 180 25 T360 27 L360 32 L0 32 Z" fill="#e6f4ff" opacity="0.9"/>
            </svg>

            <!-- Twinkling stars & distant night city skyline -->
            <svg class="l10-city-skyline" viewBox="0 0 360 150" preserveAspectRatio="none" fill="none">
              <circle cx="48" cy="24" r="1.4" fill="#fff" opacity="0.8"/>
              <circle cx="142" cy="18" r="1.8" fill="#ffe98a" opacity="0.85"/>
              <circle cx="246" cy="28" r="1.4" fill="#cfe9ff" opacity="0.75"/>
              <path d="M0 150 V98 H34 V72 H68 V104 H98 V62 H136 V92 H174 V76 H210 V106 H248 V68 H292 V96 H328 V80 H360 V150 Z" fill="#0b1736"/>
              <rect x="44" y="82" width="6" height="8" fill="#ffe58f" opacity="0.75"/>
              <rect x="108" y="74" width="6" height="8" fill="#ffe58f" opacity="0.8"/>
              <rect x="120" y="88" width="6" height="8" fill="#9be7ff" opacity="0.6"/>
              <rect x="258" y="78" width="7" height="9" fill="#ffe58f" opacity="0.8"/>
              <rect x="272" y="92" width="6" height="8" fill="#ffb84d" opacity="0.7"/>
            </svg>
          </div>
          <div class="l10-balcony-railing"></div>
          <div class="l10-balcony-floor"></div>
        </div>

        <!-- Garland along the snowy cornice (lights up brightly in colors on win!) -->
        <svg class="l10-garland" id="l10-garland" viewBox="0 0 340 44" fill="none" aria-hidden="true">
          <path d="M8 10 Q86 34 158 16" stroke="#8596b3" stroke-width="2.5"/>
          <path class="l10-garland-broken" d="M182 18 Q258 34 332 10" stroke="#8596b3" stroke-width="2.5"/>
          <circle class="l10-bulb l10-bulb--1" cx="54" cy="24" r="5.5" fill="#52607a"/>
          <circle class="l10-bulb l10-bulb--2" cx="110" cy="24" r="5.5" fill="#52607a"/>
          <circle class="l10-bulb l10-bulb--3" cx="170" cy="18" r="5.5" fill="#52607a"/>
          <circle class="l10-bulb l10-bulb--4" cx="232" cy="24" r="5.5" fill="#52607a"/>
          <circle class="l10-bulb l10-bulb--5" cx="288" cy="22" r="5.5" fill="#52607a"/>
        </svg>

        <!-- Easter Egg 4: Icicles under cornice -->
        <button type="button" class="prop-btn l10-icicles" id="l10-icicles" aria-label="Сосульки под карнизом">
          <svg viewBox="0 0 54 24" width="50" height="22" fill="none" aria-hidden="true">
            <polygon points="4,0 14,0 9,18" fill="#d9f5ff" opacity="0.9"/>
            <polygon points="18,0 30,0 24,23" fill="#ffffff" opacity="0.95"/>
            <polygon points="36,0 46,0 41,16" fill="#bcebff" opacity="0.88"/>
          </svg>
        </button>

        <!-- Easter Egg 2: Bright crescent moon in sky -->
        <button type="button" class="prop-btn l10-moon" id="l10-moon" aria-label="Яркий полумесяц">
          <svg viewBox="0 0 46 46" width="42" height="42" fill="none" aria-hidden="true">
            <path d="M29 8 A15 15 0 1 0 36 33 A11.5 11.5 0 1 1 29 8 Z" fill="#ffe98a" stroke="#fff7cc" stroke-width="1.2"/>
          </svg>
        </button>

        <!-- Easter Egg 3: Distant rooftop antenna with blinking red beacon -->
        <button type="button" class="prop-btn l10-antenna" id="l10-antenna" aria-label="Крышная антенна">
          <svg viewBox="0 0 30 46" width="26" height="42" fill="none" aria-hidden="true">
            <line x1="15" y1="10" x2="15" y2="44" stroke="#6b7f9e" stroke-width="2.4"/>
            <line x1="6" y1="22" x2="24" y2="22" stroke="#6b7f9e" stroke-width="2"/>
            <line x1="9" y1="30" x2="21" y2="30" stroke="#6b7f9e" stroke-width="2"/>
            <circle class="l10-beacon" cx="15" cy="8" r="4" fill="#ff4757"/>
          </svg>
        </button>

        <!-- Easter Egg 1: Little owl in knitted scarf on balcony railing -->
        <button type="button" class="prop-btn l10-owl" id="l10-owl" aria-label="Сова в шарфике">
          <svg viewBox="0 0 46 50" width="42" height="46" fill="none" aria-hidden="true">
            <ellipse cx="23" cy="30" rx="15" ry="16" fill="#7d5840" stroke="#a87c5d" stroke-width="1.4"/>
            <ellipse cx="23" cy="34" rx="10" ry="10" fill="#d9c2a8"/>
            <polygon points="10,16 14,8 19,15" fill="#63432e"/>
            <polygon points="36,16 32,8 27,15" fill="#63432e"/>
            <circle cx="17" cy="22" r="5" fill="#fff7cc"/>
            <circle cx="29" cy="22" r="5" fill="#fff7cc"/>
            <circle class="l10-owl-eye" cx="17" cy="22" r="2.2" fill="#1e2436"/>
            <circle class="l10-owl-eye" cx="29" cy="22" r="2.2" fill="#1e2436"/>
            <polygon points="23,24 20.5,28 25.5,28" fill="#ffb84d"/>
            <!-- Knitted scarf -->
            <rect x="11" y="29" width="24" height="6" rx="3" fill="#e63950"/>
            <rect x="27" y="33" width="6" height="10" rx="2" fill="#e63950"/>
            <line x1="16" y1="29" x2="16" y2="35" stroke="#ffe98a" stroke-width="2"/>
            <line x1="24" y1="29" x2="24" y2="35" stroke="#ffe98a" stroke-width="2"/>
          </svg>
        </button>

        <!-- Step 1: Fluffy moonlit cloud -->
        <div class="l10-cloud" id="l10-cloud" aria-label="Пушистое облачко">
          <svg viewBox="0 0 90 52" width="82" height="48" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="l10CloudGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="100%" stop-color="#b8d8f8"/>
              </linearGradient>
            </defs>
            <path d="M18 40 H70 C79 40 83 34 82 26 C80 19 73 16 66 17 C62 8 51 5 42 7 C35 9 30 14 28 19 C20 18 11 22 10 29 C9 36 13 40 18 40 Z" fill="url(#l10CloudGrad)" stroke="#fff7cc" stroke-width="1.8"/>
          </svg>
        </div>

        <!-- Hero on ribbed aluminum stepladder -->
        <div class="l10-ladder-group is-wobbly" id="l10-ladder-group">
          <div class="l10-hero" id="l10-hero" aria-label="Герой на стремянке">
            <svg viewBox="0 0 76 86" width="70" height="80" fill="none" aria-hidden="true">
              <path d="M22 44 L14 18" stroke="#3c73c9" stroke-width="8" stroke-linecap="round"/>
              <path d="M54 44 L62 18" stroke="#3c73c9" stroke-width="8" stroke-linecap="round"/>
              <rect x="20" y="38" width="36" height="36" rx="11" fill="#3c73c9" stroke="#7cb0ff" stroke-width="1.4"/>
              <rect x="20" y="42" width="36" height="7" fill="#e63950"/>
              <circle cx="38" cy="26" r="14" fill="#ffe1c4"/>
              <path d="M25 22 C27 10 49 10 51 22 Z" fill="#e63950"/>
              <rect x="24" y="20" width="28" height="4.5" rx="2" fill="#fff"/>
              <circle cx="33" cy="26" r="2" fill="#1e2436"/>
              <circle cx="43" cy="26" r="2" fill="#1e2436"/>
            </svg>
          </div>
          <svg class="l10-ladder-svg" viewBox="0 0 78 94" width="72" height="88" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="l10Alum" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#8b9db8"/>
                <stop offset="50%" stop-color="#e8f1fc"/>
                <stop offset="100%" stop-color="#697c99"/>
              </linearGradient>
            </defs>
            <ellipse cx="39" cy="89" rx="32" ry="4.5" fill="rgba(0,0,0,0.38)"/>
            <line x1="21" y1="6" x2="11" y2="86" stroke="url(#l10Alum)" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="57" y1="6" x2="67" y2="86" stroke="url(#l10Alum)" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="18" y1="24" x2="60" y2="24" stroke="#cfd8e6" stroke-width="5"/>
            <line x1="15" y1="46" x2="63" y2="46" stroke="#cfd8e6" stroke-width="5"/>
            <line x1="13" y1="68" x2="65" y2="68" stroke="#cfd8e6" stroke-width="5"/>
            <!-- Rivets -->
            <circle cx="19" cy="24" r="1.5" fill="#465670"/><circle cx="59" cy="24" r="1.5" fill="#465670"/>
            <circle cx="16" cy="46" r="1.5" fill="#465670"/><circle cx="62" cy="46" r="1.5" fill="#465670"/>
          </svg>
          <div class="l10-ladder-base" id="l10-ladder-base" aria-label="Место под стремянкой">
            <div class="l10-cloud-placed" id="l10-cloud-placed">☁️</div>
          </div>
        </div>

        <!-- Step 3: Metal electrical panel on wall with braided wires & sparks -->
        <div class="l10-panel" id="l10-panel" aria-label="Электрический щиток">
          <div class="l10-panel-cover" id="l10-panel-cover">
            <span class="l10-bolt">⚡</span>
            <span class="l10-screw-dot" title="Винтик">⊕</span>
          </div>
          <button type="button" class="prop-btn l10-wires-btn" id="l10-wires" aria-label="Соединить провода">
            <svg viewBox="0 0 64 56" width="58" height="50" fill="none" aria-hidden="true">
              <path d="M4 18 H24" stroke="#ff5e6c" stroke-width="4.5" stroke-linecap="round"/>
              <path d="M40 18 H60" stroke="#ff5e6c" stroke-width="4.5" stroke-linecap="round"/>
              <path d="M4 38 H24" stroke="#4cc9f0" stroke-width="4.5" stroke-linecap="round"/>
              <path d="M40 38 H60" stroke="#4cc9f0" stroke-width="4.5" stroke-linecap="round"/>
              <circle class="l10-wire-spark" cx="32" cy="18" r="3" fill="#ffe98a"/>
              <circle class="l10-wire-spark" cx="32" cy="38" r="3" fill="#70e4ff" style="animation-delay:0.4s"/>
              <path class="l10-wire-bridge" d="M22 18 H42 M22 38 H42" stroke="#ffe98a" stroke-width="5" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <!-- Step 2: Textured textile backpack -> opens to show flap, screwdriver & drink -->
        <div class="l10-bottom-bar">
          <button type="button" class="prop-btn l10-backpack-btn" id="l10-backpack" aria-label="Туристический рюкзак">
            <svg viewBox="0 0 74 76" width="66" height="68" fill="none" aria-hidden="true">
              <ellipse cx="37" cy="70" rx="26" ry="4.5" fill="rgba(0,0,0,0.38)"/>
              <path d="M25 14 C25 6 49 6 49 14" stroke="#d48917" stroke-width="4" fill="none"/>
              <rect x="13" y="14" width="48" height="54" rx="14" fill="#287355" stroke="#62bd96" stroke-width="2"/>
              <!-- Straps & pocket -->
              <rect x="21" y="14" width="6" height="54" fill="#1d543e" opacity="0.5"/>
              <rect x="47" y="14" width="6" height="54" fill="#1d543e" opacity="0.5"/>
              <rect x="19" y="38" width="36" height="22" rx="6" fill="#1f5942" stroke="#62bd96" stroke-width="1.4"/>
              <!-- Zipper -->
              <line x1="21" y1="43" x2="53" y2="43" stroke="#ffd56b" stroke-width="1.6" stroke-dasharray="3 2"/>
              <rect x="29" y="34" width="16" height="6" rx="2" fill="#ffd56b"/>
            </svg>
            <span class="l10-bp-label" id="l10-bp-label">Рюкзак (тап)</span>
          </button>

          <div class="l10-loot is-hidden-loot" id="l10-loot">
            <div class="l10-tool" id="l10-screwdriver" aria-label="Отвёртка">
              <svg viewBox="0 0 64 36" width="58" height="32" fill="none" aria-hidden="true">
                <rect x="4" y="10" width="24" height="16" rx="6" fill="#ff7a1a" stroke="#ffd2a6" stroke-width="1.5"/>
                <line x1="10" y1="13" x2="22" y2="13" stroke="#9e3d00" stroke-width="2" stroke-linecap="round"/>
                <line x1="10" y1="23" x2="22" y2="23" stroke="#9e3d00" stroke-width="2" stroke-linecap="round"/>
                <rect x="28" y="15.5" width="28" height="5" rx="2" fill="#dce8fa"/>
                <polygon points="54,14 62,18 54,22" fill="#9eb0cf"/>
              </svg>
              <span>Отвёртка</span>
            </div>

            <div class="l10-tool" id="l10-drink" aria-label="Бодрящий напиток">
              <svg viewBox="0 0 42 54" width="36" height="46" fill="none" aria-hidden="true">
                <rect x="8" y="6" width="26" height="42" rx="5" fill="#17191f" stroke="#ff7a1a" stroke-width="2"/>
                <path d="M10 22 L32 16 L32 26 L10 32 Z" fill="#ff7a1a"/>
                <rect x="11" y="4" width="20" height="4" rx="2" fill="#cfd8e6"/>
              </svg>
              <span>Заряд</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const sceneEl = container.querySelector('#l10-scene');
    const owlBtn = container.querySelector('#l10-owl');
    const moonBtn = container.querySelector('#l10-moon');
    const antennaBtn = container.querySelector('#l10-antenna');
    const iciclesBtn = container.querySelector('#l10-icicles');
    const cloudEl = container.querySelector('#l10-cloud');
    const ladderGroup = container.querySelector('#l10-ladder-group');
    const ladderBase = container.querySelector('#l10-ladder-base');
    const cloudPlaced = container.querySelector('#l10-cloud-placed');
    const heroEl = container.querySelector('#l10-hero');
    const panelEl = container.querySelector('#l10-panel');
    const wiresBtn = container.querySelector('#l10-wires');
    const backpackBtn = container.querySelector('#l10-backpack');
    const bpLabel = container.querySelector('#l10-bp-label');
    const lootEl = container.querySelector('#l10-loot');
    const screwdriverEl = container.querySelector('#l10-screwdriver');
    const drinkEl = container.querySelector('#l10-drink');

    let cloudDone = false;
    let backpackOpen = false;
    let panelOpen = false;
    let wiresDone = false;
    let won = false;
    let winTimer = null;

    const bounce = (el) => {
      el.classList.remove('is-prop-hop');
      void el.offsetWidth;
      el.classList.add('is-prop-hop');
    };

    // 4 Easter Eggs
    const onOwlClick = () => {
      bounce(owlBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(owlBtn, { type: 'sparkle', count: 6, colors: ['#ffe98a', '#ff9aa8'], spread: 34 });
      const r = owlBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.top, 'Угу! Только не свались оттуда');
    };

    const onMoonClick = () => {
      bounce(moonBtn);
      ctx.sfx?.snap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(moonBtn, { type: 'star', count: 8, spread: 44 });
      const r = moonBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.bottom + 10, 'Луна сегодня работает прожектором');
    };

    const onAntennaClick = () => {
      antennaBtn.classList.toggle('is-fast-blink');
      ctx.sfx?.tick?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(antennaBtn, { type: 'sparkle', count: 6, colors: ['#ff4757', '#ffe98a'], spread: 32 });
      const r = antennaBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 10, 'Приём, Новый год на связи!');
    };

    const onIciclesClick = () => {
      bounce(iciclesBtn);
      ctx.sfx?.tick?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(iciclesBtn, { type: 'snow', count: 7, spread: 36 });
      const r = iciclesBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 10, 'Осторожно, хрупкий декор');
    };

    owlBtn.addEventListener('click', onOwlClick);
    moonBtn.addEventListener('click', onMoonClick);
    antennaBtn.addEventListener('click', onAntennaClick);
    iciclesBtn.addEventListener('click', onIciclesClick);

    // Step 1: Cloud -> Ladder base
    const cloudDrag = makeDraggable(cloudEl, {
      targets: [ladderBase, ladderGroup],
      snapBack: true,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onMove({ hitTarget }) { ladderBase.classList.toggle('is-hover', Boolean(hitTarget)); },
      onEnd({ hitTarget }) {
        ladderBase.classList.remove('is-hover');
        if (!hitTarget || cloudDone) return false;

        cloudDone = true;
        cloudEl.classList.add('is-used');
        cloudDrag.setDisabled(true);
        ladderGroup.classList.remove('is-wobbly');
        cloudPlaced.classList.add('is-visible');
        ctx.sfx?.snap?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(ladderBase, { type: 'sparkle', count: 8, spread: 48 });
        const r = ladderBase.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2, r.top - 10, 'Мягкая страховка готова! ☁️');
        return true;
      },
    });

    // Step 2: Tap backpack to open
    const onBackpackClick = () => {
      if (backpackOpen) return;
      backpackOpen = true;
      lootEl.classList.remove('is-hidden-loot');
      bpLabel.textContent = 'Открыт ✓';
      ctx.sfx?.snap?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(backpackBtn, { type: 'sparkle', count: 7, spread: 42 });
    };
    backpackBtn.addEventListener('click', onBackpackClick);

    // Step 3a: Screwdriver -> Panel
    const screwdriverDrag = makeDraggable(screwdriverEl, {
      targets: [panelEl],
      snapBack: true,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onMove({ hitTarget }) { panelEl.classList.toggle('is-hover', Boolean(hitTarget)); },
      onEnd({ hitTarget }) {
        panelEl.classList.remove('is-hover');
        if (!hitTarget || panelOpen) return false;

        panelOpen = true;
        screwdriverEl.classList.add('is-used');
        screwdriverDrag.setDisabled(true);
        panelEl.classList.add('is-open');
        ctx.sfx?.snap?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(panelEl, { type: 'star', count: 7, spread: 40 });
        const r = panelEl.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2, r.top, 'Щиток открыт! Тапни по проводам ⚡');
        return true;
      },
    });

    // Step 3b: Tap wires to connect
    const onWiresClick = () => {
      if (!panelOpen || wiresDone) return;
      wiresDone = true;
      panelEl.classList.add('is-wired');
      ctx.sfx?.merge?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(panelEl, { type: 'sparkle', count: 10, colors: ['#ffe98a', '#70e4ff', '#ff6b81'], spread: 50 });
      const r = panelEl.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Ток пошёл! ⚡');
    };
    wiresBtn.addEventListener('click', onWiresClick);

    // Step 4: Drink -> Hero
    const drinkDrag = makeDraggable(drinkEl, {
      targets: [heroEl, ladderGroup],
      snapBack: true,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onEnd({ hitTarget }) {
        if (!hitTarget || won) return false;
        const r = heroEl.getBoundingClientRect();

        if (!cloudDone) {
          ctx.sfx?.error?.();
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Лестница шатается — сначала подложи облачко!');
          return false;
        }
        if (!wiresDone) {
          ctx.sfx?.error?.();
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Тока нет — сначала почини провода в щитке!');
          return false;
        }

        won = true;
        drinkEl.classList.add('is-used');
        drinkDrag.setDisabled(true);
        sceneEl.classList.add('is-lit');
        ctx.sfx?.merge?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(heroEl, { type: 'star', count: 12, spread: 70 });
        ctx.showBubble?.(r.left + r.width / 2, r.top, 'Заряд 100%! Да будет свет! ✨');

        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 900);
        return true;
      },
    });

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      owlBtn.removeEventListener('click', onOwlClick);
      moonBtn.removeEventListener('click', onMoonClick);
      antennaBtn.removeEventListener('click', onAntennaClick);
      iciclesBtn.removeEventListener('click', onIciclesClick);
      backpackBtn.removeEventListener('click', onBackpackClick);
      wiresBtn.removeEventListener('click', onWiresClick);
      cloudDrag.destroy();
      screwdriverDrag.destroy();
      drinkDrag.destroy();
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level10;
