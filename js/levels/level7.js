import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const level7 = {
  id: 7,
  title: 'Ой, прилип!',
  task: 'Бедняга прилип языком к столбу — спаси его!',
  hint: 'Тянуть нельзя — нужно тепло. Попробуй разогнать тучу и открыть термос',
  winText: 'Физика спасена! Ни один язык на севере не пострадал',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l7n-scene" id="l7n-scene">
        <!-- 0-44% Starry Winter Sky with Crescent Moon, Sun & Draggable Cloud -->
        <div class="l7n-sky" aria-hidden="true">
          <svg class="l7n-sky-stars" viewBox="0 0 360 180" preserveAspectRatio="none" fill="none">
            <circle cx="34" cy="28" r="1.6" fill="#fff" opacity="0.85"/>
            <circle cx="96" cy="52" r="1.3" fill="#cfe9ff" opacity="0.75"/>
            <circle cx="164" cy="24" r="1.8" fill="#ffe98a" opacity="0.9"/>
            <circle cx="218" cy="44" r="1.4" fill="#fff" opacity="0.75"/>
            <circle cx="332" cy="56" r="1.5" fill="#fff" opacity="0.7"/>
            <!-- Crescent moon -->
            <path d="M52 24 A13 13 0 1 0 58 46 A10 10 0 1 1 52 24 Z" fill="#ffe98a" opacity="0.85"/>
          </svg>
          <div class="l7n-sun" id="l7n-sun">
            <svg viewBox="0 0 76 76" width="66" height="66" fill="none">
              <defs>
                <radialGradient id="l7SunGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#fff8cc"/>
                  <stop offset="55%" stop-color="#ffe066"/>
                  <stop offset="100%" stop-color="#f2a93b"/>
                </radialGradient>
              </defs>
              <circle cx="38" cy="38" r="22" fill="url(#l7SunGrad)"/>
              <g stroke="#ffe98a" stroke-width="3.2" stroke-linecap="round">
                <line x1="38" y1="4" x2="38" y2="12"/><line x1="38" y1="64" x2="38" y2="72"/>
                <line x1="4" y1="38" x2="12" y2="38"/><line x1="64" y1="38" x2="72" y2="38"/>
                <line x1="14" y1="14" x2="20" y2="20"/><line x1="56" y1="56" x2="62" y2="62"/>
                <line x1="62" y1="14" x2="56" y2="20"/><line x1="20" y1="56" x2="14" y2="62"/>
              </g>
            </svg>
          </div>
        </div>

        <!-- Golden sunbeam once cloud moves -->
        <div class="l7n-sunbeam" id="l7n-sunbeam" aria-hidden="true"></div>

        <!-- Draggable volumetric cloud covering sun -->
        <div class="l7n-cloud" id="l7n-cloud" aria-label="Серая туча">
          <svg viewBox="0 0 122 68" width="110" height="60" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="l7CloudGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#9cb0cf"/>
                <stop offset="55%" stop-color="#6b7f9e"/>
                <stop offset="100%" stop-color="#4b5c78"/>
              </linearGradient>
            </defs>
            <path d="M26 54 H96 C108 54 115 45 113 35 C111 25 102 20 93 21 C88 10 74 5 61 8 C51 10 44 17 41 23 C31 21 19 27 17 37 C15 47 20 54 26 54 Z" fill="url(#l7CloudGrad)" stroke="#b8cbe6" stroke-width="1.8"/>
          </svg>
        </div>

        <!-- 28-50% Distant Snowy Pines & Glowing Cottages + 48-78% Foreground Snowdrifts -->
        <svg class="l7n-landscape" viewBox="0 0 360 320" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="l7DriftBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#9ec3e8" stop-opacity="0.52"/>
              <stop offset="100%" stop-color="#5d84b8" stop-opacity="0.4"/>
            </linearGradient>
            <linearGradient id="l7DriftFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f2f9ff"/>
              <stop offset="55%" stop-color="#d8ecff"/>
              <stop offset="100%" stop-color="#b4d4f2"/>
            </linearGradient>
          </defs>
          <!-- Distant pines & cozy cottages (horizon ~34-50%) -->
          <polygon points="28,38 10,110 46,110" fill="#17305c"/>
          <polygon points="60,24 38,110 82,110" fill="#1d3a6e"/>
          <rect x="262" y="56" width="38" height="44" fill="#162b52"/>
          <polygon points="256,58 281,34 306,58" fill="#234278"/>
          <rect x="270" y="66" width="8" height="10" rx="1" fill="#ffe58f"/>
          <rect x="284" y="66" width="8" height="10" rx="1" fill="#ffb84d"/>
          <polygon points="330,30 308,110 352,110" fill="#17305c"/>
          <!-- Back snowdrift -->
          <path d="M0 108 Q95 72 195 102 T360 92 L360 320 L0 320 Z" fill="url(#l7DriftBack)"/>
          <!-- Front fluffy snowdrift -->
          <path d="M0 132 Q115 106 230 128 T360 118 L360 320 L0 320 Z" fill="url(#l7DriftFront)"/>
          <path d="M0 132 Q115 106 230 128 T360 118" stroke="#ffffff" stroke-width="2.5" opacity="0.95"/>
          <circle cx="58" cy="176" r="2" fill="#fff"/>
          <circle cx="182" cy="158" r="2" fill="#fff"/>
          <circle cx="304" cy="172" r="2" fill="#fff"/>
        </svg>

        <!-- Easter Egg 3: Thermometer planted firmly in left snowdrift -->
        <button type="button" class="prop-btn l7n-thermo-post" id="l7n-thermo" aria-label="Уличный термометр -30°C">
          <svg viewBox="0 0 38 68" width="34" height="60" fill="none" aria-hidden="true">
            <ellipse cx="19" cy="64" rx="12" ry="3.5" fill="rgba(22,52,96,0.28)"/>
            <rect x="16" y="42" width="6" height="22" rx="2" fill="#6b4123"/>
            <rect x="5" y="4" width="28" height="42" rx="8" fill="#152852" stroke="#8ec5ff" stroke-width="1.8"/>
            <rect x="16" y="10" width="6" height="22" rx="3" fill="#2c4475"/>
            <rect x="16" y="22" width="6" height="10" rx="3" fill="#5ce1e6"/>
            <circle cx="19" cy="34" r="5" fill="#5ce1e6"/>
            <text x="19" y="44" text-anchor="middle" fill="#dff4ff" font-size="7.5" font-weight="900" font-family="sans-serif">-30°C</text>
          </svg>
        </button>

        <!-- Easter Egg 4: Shovel planted firmly in right snowdrift -->
        <button type="button" class="prop-btn l7n-shovel-btn" id="l7n-shovel" aria-label="Детская лопатка в сугробе">
          <svg viewBox="0 0 46 54" width="40" height="46" fill="none" aria-hidden="true">
            <ellipse cx="26" cy="48" rx="14" ry="4" fill="rgba(22,52,96,0.28)"/>
            <line x1="16" y1="8" x2="28" y2="36" stroke="#d99a4a" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M11 6 H21 C23 6 23 11 20 11 H12 C9 11 9 6 11 6 Z" fill="#ff6b81"/>
            <path d="M19 34 L36 28 L40 44 C36 48 26 50 22 46 Z" fill="#ff6b81" stroke="#ffc2cc" stroke-width="1.4"/>
          </svg>
        </button>

        <!-- Tall Massive Cast-Iron Streetlamp (top: 18%..70%) + Hero pressed flush against pole (0px tongue gap!) -->
        <div class="l7n-actor-stage">
          <div class="l7n-pole-group">
            <!-- Easter Egg 1: Plump bullfinch on top of lantern -->
            <button type="button" class="prop-btn l7n-bullfinch" id="l7n-bullfinch" aria-label="Снегирь на фонаре">
              <svg viewBox="0 0 46 38" width="40" height="34" fill="none" aria-hidden="true">
                <ellipse cx="22" cy="24" rx="13" ry="10" fill="#e63946"/>
                <path d="M12 20 C16 12 30 12 34 20 C29 22 18 22 12 20 Z" fill="#525d73"/>
                <circle cx="15" cy="17" r="7.5" fill="#1e2436"/>
                <circle cx="13" cy="15.5" r="1.6" fill="#fff"/>
                <polygon points="8,17 2,19 8,21" fill="#ffd56b"/>
                <path d="M21 20 Q30 18 33 25 Q26 27 21 20 Z" fill="#2c3547"/>
                <path d="M33 23 L43 26 L34 28 Z" fill="#1e2436"/>
              </svg>
            </button>

            <!-- Easter Egg 2: Icicles under lantern head -->
            <button type="button" class="prop-btn l7n-icicles" id="l7n-icicles" aria-label="Сосульки под плафоном">
              <svg viewBox="0 0 44 24" width="40" height="22" fill="none" aria-hidden="true">
                <polygon points="4,0 12,0 8,18" fill="#d9f5ff" opacity="0.92"/>
                <polygon points="16,0 26,0 21,23" fill="#ffffff" opacity="0.95"/>
                <polygon points="30,0 38,0 34,15" fill="#bcebff" opacity="0.88"/>
              </svg>
            </button>

            <svg class="l7n-pole-svg" viewBox="0 0 92 260" width="88" height="248" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="l7Iron" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#1d2433"/>
                  <stop offset="45%" stop-color="#536585"/>
                  <stop offset="100%" stop-color="#161c29"/>
                </linearGradient>
                <radialGradient id="l7LanternHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="rgba(255,232,140,0.72)"/>
                  <stop offset="100%" stop-color="rgba(255,232,140,0)"/>
                </radialGradient>
              </defs>
              <ellipse cx="46" cy="252" rx="30" ry="7" fill="rgba(16,38,74,0.34)"/>
              <circle class="l7n-lantern-halo" cx="46" cy="40" r="38" fill="url(#l7LanternHalo)"/>
              <path d="M22 28 Q46 6 70 28 Z" fill="#232c3d" stroke="#5b6d8c" stroke-width="1.4"/>
              <polygon points="28,28 64,28 58,54 34,54" fill="#ffe98a" stroke="#303c52" stroke-width="2"/>
              <line x1="46" y1="28" x2="46" y2="54" stroke="#303c52" stroke-width="1.5"/>
              <!-- Massive cast-iron column -->
              <rect x="38" y="54" width="16" height="174" rx="4" fill="url(#l7Iron)"/>
              <rect x="42" y="60" width="3.5" height="162" rx="1.5" fill="#d9eeff" opacity="0.38"/>
              <path d="M28 250 L35 220 H57 L64 250 Z" fill="url(#l7Iron)" stroke="#5b6d8c" stroke-width="1.2"/>
              <rect x="24" y="246" width="44" height="6" rx="3" fill="#232c3d"/>
            </svg>

            <!-- Ice crust directly on right side of pole at mouth height -->
            <div class="l7n-freeze-zone" id="l7n-freeze-zone" aria-label="Место примерзания">
              <div class="l7n-ice-blob" id="l7n-ice-blob">
                <span class="l7n-melt-drop"></span>
              </div>
            </div>
          </div>

          <!-- Hero pressed flush right next to pole so tongue bridges pole & mouth with 0px gap -->
          <button type="button" class="prop-btn l7n-hero-btn" id="l7n-hero" aria-label="Прилипший герой">
            <span class="l7n-breath-puff" aria-hidden="true"></span>
            <svg viewBox="0 0 98 134" width="92" height="126" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="l7Coat" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#4095ed"/>
                  <stop offset="100%" stop-color="#1e57a6"/>
                </linearGradient>
              </defs>
              <ellipse cx="52" cy="126" rx="26" ry="6" fill="rgba(16,38,74,0.34)"/>
              <!-- Continuous pink tongue bridging from mouth (x=42) straight onto the pole (x=-12 -> drawn from 0 to 46) -->
              <path class="l7n-tongue" id="l7n-tongue" d="M44 54 L0 52 C-2 52 -2 59 0 59 L44 59 Z" fill="#ff6b8b" stroke="#d94568" stroke-width="1.5"/>
              <rect x="30" y="72" width="44" height="46" rx="15" fill="url(#l7Coat)" stroke="#8ec5ff" stroke-width="1.6"/>
              <circle cx="52" cy="90" r="2.6" fill="#ffe98a"/>
              <circle cx="52" cy="102" r="2.6" fill="#ffe98a"/>
              <rect x="28" y="66" width="48" height="12" rx="6" fill="#e63950"/>
              <rect x="36" y="66" width="6" height="12" fill="#ffe98a"/>
              <rect x="52" y="66" width="6" height="12" fill="#ffe98a"/>
              <rect x="58" y="74" width="11" height="22" rx="4" fill="#e63950"/>
              <rect x="58" y="82" width="11" height="5" fill="#ffe98a"/>
              <circle cx="52" cy="48" r="22" fill="#ffe1c4"/>
              <path d="M30 42 C32 20 72 20 74 42 Z" fill="#d9384e" stroke="#ff9aa8" stroke-width="1.4"/>
              <rect x="28" y="38" width="48" height="8" rx="4" fill="#ffffff"/>
              <circle cx="52" cy="18" r="6.5" fill="#ffffff"/>
              <circle cx="43" cy="46" r="3" fill="#1e2436"/><circle cx="44" cy="45" r="1" fill="#fff"/>
              <circle cx="59" cy="46" r="3" fill="#1e2436"/><circle cx="60" cy="45" r="1" fill="#fff"/>
              <ellipse cx="38" cy="53" rx="4" ry="2.2" fill="#ff8f9c" opacity="0.65"/>
              <ellipse cx="64" cy="53" rx="4" ry="2.2" fill="#ff8f9c" opacity="0.65"/>
            </svg>
          </button>
        </div>

        <!-- 76-96% Volumetric 2.5D Wooden Park Bench (backrest + seat + legs) with thermos & mitten resting ON seat -->
        <div class="l7n-bench">
          <div class="l7n-bench-backrest" aria-hidden="true">
            <span class="l7n-bench-snow"></span>
            <span class="l7n-bench-snow l7n-bench-snow--r"></span>
          </div>

          <div class="l7n-bench-seat-wrap">
            <div class="l7n-bench-items">
              <div class="l7n-thermos" id="l7n-thermos" aria-label="Термос с горячим чаем">
                <svg viewBox="0 0 56 80" width="48" height="68" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="l7Metal" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stop-color="#9fb0c9"/><stop offset="35%" stop-color="#f0f6ff"/>
                      <stop offset="70%" stop-color="#a8bad4"/><stop offset="100%" stop-color="#6c7d99"/>
                    </linearGradient>
                  </defs>
                  <ellipse cx="28" cy="75" rx="18" ry="4" fill="rgba(0,0,0,0.4)"/>
                  <g class="l7n-thermos-steam" id="l7n-thermos-steam">
                    <path d="M22 14 C19 8 25 5 22 0" stroke="#fff4d6" stroke-width="2.4" stroke-linecap="round"/>
                    <path d="M33 13 C30 7 36 4 33 0" stroke="#fff4d6" stroke-width="2.4" stroke-linecap="round"/>
                  </g>
                  <rect class="l7n-thermos-cap" id="l7n-thermos-cap" x="16" y="10" width="24" height="12" rx="4" fill="#ffd56b" stroke="#c9861c" stroke-width="1.5"/>
                  <rect x="19" y="21" width="18" height="6" rx="2" fill="#cfd8e6"/>
                  <rect x="12" y="26" width="32" height="47" rx="8" fill="url(#l7Metal)" stroke="#d9e8ff" stroke-width="1.2"/>
                  <rect x="12" y="40" width="32" height="18" fill="#c9364e"/>
                  <line x1="12" y1="46" x2="44" y2="46" stroke="#ffe98a" stroke-width="2" opacity="0.8"/>
                  <line x1="12" y1="53" x2="44" y2="53" stroke="#1e5740" stroke-width="2.2" opacity="0.8"/>
                  <line x1="22" y1="40" x2="22" y2="58" stroke="#ffe98a" stroke-width="2" opacity="0.7"/>
                  <line x1="34" y1="40" x2="34" y2="58" stroke="#1e5740" stroke-width="2" opacity="0.7"/>
                </svg>
              </div>

              <button type="button" class="prop-btn l7n-mitten-btn" id="l7n-mitten" aria-label="Тёплая варежка">
                <svg viewBox="0 0 58 56" width="48" height="46" fill="none" aria-hidden="true">
                  <ellipse cx="29" cy="50" rx="16" ry="4" fill="rgba(0,0,0,0.34)"/>
                  <path d="M18 14 C18 7 38 7 38 14 V38 H18 Z" fill="#4a90e2" stroke="#9ec8ff" stroke-width="1.6"/>
                  <path d="M18 25 C10 23 8 30 14 34 L18 35" fill="#4a90e2" stroke="#9ec8ff" stroke-width="1.6"/>
                  <path d="M22 20 L28 16 L34 20" stroke="#ffe98a" stroke-width="2" fill="none"/>
                  <rect x="15" y="36" width="26" height="9" rx="4" fill="#ffffff"/>
                </svg>
              </button>
            </div>

            <div class="l7n-bench-plank" aria-hidden="true">
              <span class="l7n-bench-rivet l7n-bench-rivet--l"></span>
              <span class="l7n-bench-rivet l7n-bench-rivet--r"></span>
            </div>
            <div class="l7n-bench-legs" aria-hidden="true">
              <span></span><span></span>
            </div>
          </div>
        </div>
      </div>
    `;

    const sceneEl = container.querySelector('#l7n-scene');
    const sunEl = container.querySelector('#l7n-sun');
    const sunbeamEl = container.querySelector('#l7n-sunbeam');
    const cloudEl = container.querySelector('#l7n-cloud');
    const freezeZone = container.querySelector('#l7n-freeze-zone');
    const iceBlob = container.querySelector('#l7n-ice-blob');
    const heroBtn = container.querySelector('#l7n-hero');
    const thermosEl = container.querySelector('#l7n-thermos');
    const mittenBtn = container.querySelector('#l7n-mitten');
    const bullfinchBtn = container.querySelector('#l7n-bullfinch');
    const iciclesBtn = container.querySelector('#l7n-icicles');
    const thermoBtn = container.querySelector('#l7n-thermo');
    const shovelBtn = container.querySelector('#l7n-shovel');

    let sunOut = false;
    let thermosOpen = false;
    let rescued = false;
    let winTimer = null;

    const bounceProp = (el) => {
      el.classList.remove('is-prop-hop');
      void el.offsetWidth;
      el.classList.add('is-prop-hop');
    };

    const onBullfinchClick = () => {
      bounceProp(bullfinchBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(bullfinchBtn, { type: 'sparkle', count: 6, colors: ['#ff6b81', '#ffe98a'], spread: 34 });
      const r = bullfinchBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Чирик! Говорил же, нечего столбы пробовать');
    };

    const onIciclesClick = () => {
      bounceProp(iciclesBtn);
      ctx.sfx?.tick?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(iciclesBtn, { type: 'snow', count: 7, spread: 36 });
      const r = iciclesBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 8, 'Дзинь! Почти хрусталь');
    };

    const onThermoClick = () => {
      bounceProp(thermoBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = thermoBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.top, 'Минус 30. Идеально для экспериментов');
    };

    const onShovelClick = () => {
      bounceProp(shovelBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(shovelBtn, { type: 'snow', count: 7, spread: 40 });
      const r = shovelBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.top, 'Кто-то тут строил крепость');
    };

    const onHeroClick = () => {
      if (rescued) return;
      ctx.sfx?.error?.();
      ctx.haptic.impact('light');
      const r = heroBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Ай, больно! Не тяни!');
    };

    const onMittenClick = () => {
      bounceProp(mittenBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = mittenBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Варежкой лёд не растопить');
    };

    bullfinchBtn.addEventListener('click', onBullfinchClick);
    iciclesBtn.addEventListener('click', onIciclesClick);
    thermoBtn.addEventListener('click', onThermoClick);
    shovelBtn.addEventListener('click', onShovelClick);
    heroBtn.addEventListener('click', onHeroClick);
    mittenBtn.addEventListener('click', onMittenClick);

    const cloudDrag = makeDraggable(cloudEl, {
      snapBack: false,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onMove({ distance }) {
        if (!sunOut && distance >= 50) {
          sunOut = true;
          sunEl.classList.add('is-shining');
          sunbeamEl.classList.add('is-visible');
          iceBlob.classList.add('is-melting');
          ctx.sfx?.snap?.();
          ctx.haptic.impact('medium');
          ctx.particles?.spawnFromElement?.(sunEl, { type: 'star', count: 9, spread: 54 });
          const r = sunEl.getBoundingClientRect();
          ctx.showBubble?.(r.left + r.width / 2, r.bottom + 14, 'Солнышко! Лёд чуть подтаял ☀️');
        }
      },
    });

    const thermosDrag = makeDraggable(thermosEl, {
      targets: [freezeZone, heroBtn],
      snapBack: true,
      threshold: 6,
      onTap() {
        if (rescued) return;
        if (!thermosOpen) {
          thermosOpen = true;
          thermosEl.classList.add('is-open');
          ctx.sfx?.snap?.();
          ctx.haptic.impact('medium');
          ctx.particles?.spawnFromElement?.(thermosEl, { type: 'sparkle', count: 7, colors: ['#fff4d6', '#ffe98a'], spread: 36 });
          const r = thermosEl.getBoundingClientRect();
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Термос открыт! Горячий чай ☕');
        }
      },
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onEnd({ hitTarget, moved }) {
        if (!moved || !hitTarget || rescued) return false;
        const r = freezeZone.getBoundingClientRect();

        if (!thermosOpen) {
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Сначала открой термос (тапни по нему)!');
          return false;
        }
        if (!sunOut) {
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Слишком морозно — сначала разгони тучку!');
          return false;
        }

        rescued = true;
        thermosDrag.setDisabled(true);
        cloudDrag.setDisabled(true);
        sceneEl.classList.add('is-rescued');
        ctx.sfx?.merge?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(freezeZone, { type: 'star', count: 12, spread: 64 });
        ctx.showBubble?.(r.left + 30, r.top - 10, 'Ура! Свобода! 🎉');

        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 800);
        return true;
      },
    });

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      bullfinchBtn.removeEventListener('click', onBullfinchClick);
      iciclesBtn.removeEventListener('click', onIciclesClick);
      thermoBtn.removeEventListener('click', onThermoClick);
      shovelBtn.removeEventListener('click', onShovelClick);
      heroBtn.removeEventListener('click', onHeroClick);
      mittenBtn.removeEventListener('click', onMittenClick);
      cloudDrag.destroy();
      thermosDrag.destroy();
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level7;
