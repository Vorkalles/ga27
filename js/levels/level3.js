import { makeDraggable } from '../drag.js';

let cleanupFn = null;

function renderAdrenalineCanSVG() {
  return `
    <svg class="l3-can-svg" viewBox="0 0 46 80" fill="none" aria-hidden="true">
      <rect x="7" y="4" width="32" height="5" rx="2.5" fill="#cfd8e6"/>
      <rect x="5" y="8" width="36" height="4" rx="2" fill="#95a3b8"/>
      <rect x="4" y="11" width="38" height="61" rx="6" fill="#17191f" stroke="#2f3440" stroke-width="1.2"/>
      <path d="M6 25 L40 18 L40 31 L6 38 Z" fill="#ff7a1a"/>
      <path d="M19 15 L29 15 L23 26 L31 26 L16 44 L21 31 L14 31 Z" fill="#ffb347" opacity="0.92"/>
      <rect x="7" y="47" width="32" height="12" rx="3" fill="#ff6a00"/>
      <text x="23" y="55.5" text-anchor="middle" fill="#121318" font-size="6.3" font-weight="900" font-family="sans-serif">Adrenaline</text>
      <rect x="9" y="14" width="4" height="54" rx="2" fill="#ffffff" opacity="0.14"/>
      <rect x="7" y="71" width="32" height="5" rx="2.5" fill="#adb8ca"/>
    </svg>
  `;
}

function renderPillowSVG(width = 96, height = 54) {
  return `
    <svg class="l3-pillow-svg" viewBox="0 0 110 62" width="${width}" height="${height}" fill="none" aria-hidden="true">
      <path d="M14 14 Q55 4 96 14 Q106 31 96 48 Q55 58 14 48 Q4 31 14 14 Z" fill="#fff5df" stroke="#e5c88f" stroke-width="2.5"/>
      <path d="M22 20 Q55 13 88 20" stroke="#f0d9a8" stroke-width="2" stroke-linecap="round"/>
      <path d="M22 42 Q55 49 88 42" stroke="#f0d9a8" stroke-width="2" stroke-linecap="round"/>
      <circle cx="55" cy="31" r="4.5" fill="#f3c563" opacity="0.7"/>
    </svg>
  `;
}

function renderTangerineSVG() {
  return `
    <svg class="l3-tangerine-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="36" r="21" fill="#ff8a1f"/>
      <circle cx="25" cy="29" r="5" fill="#ffb866" opacity="0.55"/>
      <circle cx="39" cy="43" r="1.4" fill="#d96500" opacity="0.5"/>
      <circle cx="44" cy="34" r="1.4" fill="#d96500" opacity="0.5"/>
      <circle cx="24" cy="44" r="1.4" fill="#d96500" opacity="0.5"/>
      <path d="M32 16 C32 10 39 8 44 10 C42 15 37 18 32 16 Z" fill="#35b368"/>
      <rect x="30.8" y="11" width="2.6" height="6" rx="1.2" fill="#6b4423"/>
    </svg>
  `;
}

function renderSleepyHeroSVG(asleep = false) {
  const eyes = asleep
    ? `
      <path d="M35 45 Q40 49 45 45" stroke="#222b45" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <path d="M51 45 Q56 49 61 45" stroke="#222b45" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <path d="M44 54 Q48 57 52 54" stroke="#222b45" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    `
    : `
      <path d="M35 44 L45 44" stroke="#222b45" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="40" cy="46" r="2.2" fill="#222b45"/>
      <path d="M51 44 L61 44" stroke="#222b45" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="56" cy="46" r="2.2" fill="#222b45"/>
      <ellipse cx="48" cy="54" rx="4.2" ry="3.2" fill="#c95b6a"/>
    `;

  return `
    <svg class="l3-hero-svg${asleep ? '' : ' l3-hero-sway'}" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <rect x="26" y="60" width="44" height="28" rx="14" fill="#4f74c9"/>
      <circle cx="38" cy="72" r="2.5" fill="#ffd56b" opacity="0.8"/>
      <circle cx="56" cy="77" r="2.5" fill="#ffd56b" opacity="0.8"/>
      <circle cx="48" cy="68" r="2" fill="#9be7ff" opacity="0.85"/>
      <circle cx="48" cy="46" r="20" fill="#ffe1c4"/>
      <ellipse cx="34" cy="51" rx="4" ry="2.2" fill="#ff9494" opacity="0.55"/>
      <ellipse cx="62" cy="51" rx="4" ry="2.2" fill="#ff9494" opacity="0.55"/>
      <path d="M28 36 C30 16 56 12 72 24 C63 27 59 33 68 37 Z" fill="#3a5eb0"/>
      <rect x="26" y="32" width="44" height="7" rx="3.5" fill="#f3f7ff"/>
      <circle cx="72" cy="25" r="5" fill="#ffffff"/>
      ${eyes}
    </svg>
  `;
}

const level3 = {
  id: 3,
  title: 'Собери спальное место',
  task: 'Силы на нуле — пора спать! Уложи героя',
  hint: 'Кровати нет, придётся импровизировать. Из чего можно сложить фундамент?',
  winText: 'Архитектурный шедевр из Adrenaline готов. Заранее сладких снов ❤️',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l3-scene" id="l3-scene">
        <!-- 2.5D Room Back Wall (~42%) + Plinth + Perspective Floor (~58%) -->
        <div class="l3-room-bg" aria-hidden="true">
          <div class="l3-wall">
            <!-- Clear SVG Window with Moon & Falling Snow (left-center) -->
            <div class="l3-window-frame">
              <svg viewBox="0 0 92 74" width="100%" height="100%" fill="none">
                <rect x="3" y="3" width="86" height="68" rx="6" fill="#091533" stroke="#8f6342" stroke-width="5"/>
                <path d="M62 17 A11 11 0 1 0 62 37 A8.5 8.5 0 1 1 62 17 Z" fill="#ffe98a"/>
                <circle cx="22" cy="19" r="1.8" fill="#fff" opacity="0.9"/>
                <circle cx="34" cy="34" r="1.5" fill="#9be7ff" opacity="0.8"/>
                <circle cx="20" cy="48" r="1.6" fill="#fff" opacity="0.75"/>
                <circle cx="52" cy="52" r="1.8" fill="#fff" opacity="0.75"/>
                <circle cx="72" cy="44" r="1.4" fill="#d9f2ff" opacity="0.8"/>
                <path d="M5 61 Q32 54 58 60 T87 58 L87 69 L5 69 Z" fill="#d8eeff" opacity="0.65"/>
                <line x1="46" y1="3" x2="46" y2="71" stroke="#8f6342" stroke-width="3.5"/>
                <line x1="3" y1="39" x2="89" y2="39" stroke="#8f6342" stroke-width="3.5"/>
              </svg>
            </div>
          </div>
          <div class="l3-plinth"></div>
          <div class="l3-floor">
            <div class="l3-rug"></div>
          </div>
        </div>

        <!-- Soft warm light cone overlay when nightlight is toggled -->
        <div class="l3-light-cone" aria-hidden="true"></div>

        <!-- Top interactive zone: Sleepy hero + Speech bubble + 2.5D Nightstand with Lamp & Laptop -->
        <div class="l3-upper-area">
          <div class="l3-hero-block">
            <div class="l3-speech" id="l3-speech">Глаза слипаются... где бы прилечь?</div>
            <div class="l3-hero-wrap" id="l3-hero-target">
              ${renderSleepyHeroSVG(false)}
            </div>
          </div>

          <!-- 2.5D Wooden Nightstand against right wall -->
          <div class="l3-nightstand">
            <!-- Interactive objects standing cleanly ON the nightstand top -->
            <div class="l3-nightstand-top-items">
              <button type="button" class="prop-btn l3-lamp-svg-btn" id="l3-lamp" aria-label="Настольный ночник" title="Ночник">
                <svg viewBox="0 0 42 50" width="38" height="46" fill="none" aria-hidden="true">
                  <polygon points="10,6 32,6 38,24 4,24" fill="#ffdf8e" stroke="#d99a32" stroke-width="1.8"/>
                  <ellipse cx="21" cy="24" rx="14" ry="3" fill="#fff4cc" opacity="0.7"/>
                  <rect x="18.5" y="24" width="5" height="16" rx="2" fill="#8f5d38"/>
                  <ellipse cx="21" cy="42" rx="11" ry="4" fill="#6b4226" stroke="#b37a4e" stroke-width="1.2"/>
                </svg>
              </button>

              <button type="button" class="prop-btn l3-laptop-svg-btn" id="l3-laptop" aria-label="Открытый ноутбук" title="Ноутбук">
                <svg viewBox="0 0 56 42" width="50" height="38" fill="none" aria-hidden="true">
                  <rect x="9" y="5" width="38" height="24" rx="3" fill="#1e2a45" stroke="#9eb3d6" stroke-width="1.8"/>
                  <rect x="12" y="8" width="32" height="18" rx="1.5" fill="#4aa8ff" opacity="0.88"/>
                  <path d="M16 14 H36 M16 19 H29" stroke="#e8f6ff" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
                  <polygon points="4,30 52,30 55,36 1,36" fill="#b7c6de" stroke="#7d90b0" stroke-width="1.3"/>
                  <rect x="22" y="32" width="12" height="2" rx="1" fill="#687a99"/>
                </svg>
              </button>
            </div>

            <!-- 2.5D Wooden Nightstand body SVG -->
            <svg class="l3-nightstand-svg" viewBox="0 0 116 58" width="112" height="56" fill="none" aria-hidden="true">
              <!-- Top tabletop surface in perspective -->
              <polygon points="8,10 108,10 114,20 2,20" fill="#a87046" stroke="#c98e61" stroke-width="1.4"/>
              <!-- Front face -->
              <rect x="4" y="20" width="108" height="30" rx="3" fill="#6e4326" stroke="#4d2d18" stroke-width="1.6"/>
              <!-- Drawer -->
              <rect x="12" y="25" width="92" height="19" rx="2.5" fill="#7d4d2c" stroke="#57331b" stroke-width="1.2"/>
              <circle cx="58" cy="34.5" r="3" fill="#ffd56b"/>
              <!-- Legs -->
              <rect x="10" y="50" width="8" height="7" rx="1.5" fill="#4a2b17"/>
              <rect x="98" y="50" width="8" height="7" rx="1.5" fill="#4a2b17"/>
            </svg>
          </div>
        </div>

        <!-- Sleep Zone on the rug, with floating pill badge cleanly above border -->
        <div class="l3-sleep-zone" id="l3-sleep-zone">
          <span class="l3-zone-label" id="l3-zone-label">Место для сна (0 / 4)</span>
          <div class="l3-pillow-placed" id="l3-pillow-placed">
            ${renderPillowSVG(96, 52)}
          </div>
          <div class="l3-bed-slots" id="l3-bed-slots">
            <div class="l3-slot" data-slot="0"></div>
            <div class="l3-slot" data-slot="1"></div>
            <div class="l3-slot" data-slot="2"></div>
            <div class="l3-slot" data-slot="3"></div>
          </div>
          <div class="l3-blanket" id="l3-blanket" aria-hidden="true"></div>
          <div class="l3-sleeping-hero" id="l3-sleeping-hero">
            ${renderSleepyHeroSVG(true)}
            <span class="l3-zzz">zZz</span>
          </div>
        </div>

        <!-- Inventory tray -->
        <div class="l3-tray">
          <div class="l3-tray-row">
            <div class="l3-draggable" data-can="0" aria-label="Банка Adrenaline 1">${renderAdrenalineCanSVG()}</div>
            <div class="l3-draggable" data-can="1" aria-label="Банка Adrenaline 2">${renderAdrenalineCanSVG()}</div>
            <div class="l3-draggable" data-can="2" aria-label="Банка Adrenaline 3">${renderAdrenalineCanSVG()}</div>
            <div class="l3-draggable" data-can="3" aria-label="Банка Adrenaline 4">${renderAdrenalineCanSVG()}</div>
          </div>
          <div class="l3-tray-row">
            <div class="l3-draggable" id="l3-pillow-item" aria-label="Мягкая подушка">${renderPillowSVG(88, 48)}</div>
            <div class="l3-draggable" id="l3-tangerine-item" aria-label="Мандаринка">${renderTangerineSVG()}</div>
          </div>
        </div>
      </div>
    `;

    const sceneEl = container.querySelector('#l3-scene');
    const heroTarget = container.querySelector('#l3-hero-target');
    const speechEl = container.querySelector('#l3-speech');
    const lampBtn = container.querySelector('#l3-lamp');
    const laptopBtn = container.querySelector('#l3-laptop');
    const sleepZone = container.querySelector('#l3-sleep-zone');
    const zoneLabel = container.querySelector('#l3-zone-label');
    const slots = Array.from(container.querySelectorAll('.l3-slot'));
    const canEls = Array.from(container.querySelectorAll('[data-can]'));
    const pillowEl = container.querySelector('#l3-pillow-item');
    const pillowPlacedEl = container.querySelector('#l3-pillow-placed');
    const blanketEl = container.querySelector('#l3-blanket');
    const tangerineEl = container.querySelector('#l3-tangerine-item');
    const sleepingHeroEl = container.querySelector('#l3-sleeping-hero');

    let placedCans = 0;
    let bedReady = false;
    let finished = false;
    let winTimer = null;
    const draggables = [];

    const setSpeech = (text) => {
      speechEl.textContent = text;
      speechEl.classList.remove('is-highlight');
      void speechEl.offsetWidth;
      speechEl.classList.add('is-highlight');
    };

    const onLampClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const isDim = sceneEl.classList.toggle('is-dim-mode');
      const r = lampBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, isDim ? 'Вот так поуютнее' : 'Свет включён обратно');
    };

    const onLaptopClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = laptopBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 12, r.top, 'Игры подождут, сначала спать!');
    };

    lampBtn.addEventListener('click', onLampClick);
    laptopBtn.addEventListener('click', onLaptopClick);

    canEls.forEach((canEl) => {
      const drag = makeDraggable(canEl, {
        targets: [sleepZone],
        snapBack: true,
        onStart() {
          ctx.sfx?.drag?.();
          ctx.haptic.impact('light');
        },
        onMove({ hitTarget }) {
          sleepZone.classList.toggle('is-hover', Boolean(hitTarget));
        },
        onEnd({ hitTarget }) {
          sleepZone.classList.remove('is-hover');
          if (!hitTarget || finished) return false;

          const slot = slots[placedCans];
          if (!slot) return false;

          placedCans += 1;
          slot.innerHTML = renderAdrenalineCanSVG();
          slot.classList.add('is-filled');
          canEl.classList.add('is-used');
          drag.setDisabled(true);
          ctx.sfx?.snap?.();
          ctx.haptic.impact('medium');
          ctx.particles?.spawnFromElement?.(slot, { type: 'star', count: 7, spread: 42 });

          if (placedCans < 4) {
            zoneLabel.textContent = `Место для сна (${placedCans} / 4)`;
            if (placedCans === 1) {
              setSpeech('О, отличная идея! Давай ещё банок для фундамента.');
            }
          } else {
            bedReady = true;
            sleepZone.classList.add('is-bed-ready');
            blanketEl.classList.add('is-visible');
            zoneLabel.textContent = 'Двуспальная кровать готова! ✨';
            setSpeech('Ничего себе кровать с пледом! Осталась подушка.');
            ctx.sfx?.merge?.();
            ctx.particles?.spawnFromElement?.(sleepZone, { type: 'star', count: 12, spread: 72 });
          }
          return true;
        },
      });
      draggables.push(drag);
    });

    const pillowDrag = makeDraggable(pillowEl, {
      targets: [sleepZone],
      snapBack: true,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ hitTarget }) {
        sleepZone.classList.toggle('is-hover', Boolean(hitTarget));
      },
      onEnd({ hitTarget }) {
        sleepZone.classList.remove('is-hover');
        if (!hitTarget || finished) return false;

        if (!bedReady) {
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          setSpeech('На холодном полу жёстко... сначала собери кровать!');
          return false;
        }

        finished = true;
        pillowEl.classList.add('is-used');
        pillowDrag.setDisabled(true);
        tangerineDrag.setDisabled(true);

        pillowPlacedEl.classList.add('is-visible');
        heroTarget.classList.add('is-asleep-away');
        sleepingHeroEl.classList.add('is-visible');
        setSpeech('Вот это комфорт... zZz');
        ctx.sfx?.snap?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(sleepZone, { type: 'heart', count: 9, spread: 58 });

        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 1150);
        return true;
      },
    });
    draggables.push(pillowDrag);

    const tangerineDrag = makeDraggable(tangerineEl, {
      targets: [heroTarget],
      snapBack: true,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onEnd({ hitTarget }) {
        if (hitTarget && !finished) {
          ctx.sfx?.tap?.();
          ctx.haptic.impact('light');
          setSpeech('Вкусно, но спать всё равно охота');
          ctx.particles?.spawnFromElement?.(heroTarget, { type: 'sparkle', count: 6, colors: ['#ff9f43', '#ffe98a'], spread: 38 });
        }
        return false;
      },
    });
    draggables.push(tangerineDrag);

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      lampBtn.removeEventListener('click', onLampClick);
      laptopBtn.removeEventListener('click', onLaptopClick);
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

export default level3;
