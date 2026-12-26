import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const level14 = {
  id: 14,
  title: 'Зажги камин без спичек',
  task: 'Разожги камин, чтобы дома стало тепло и уютно!',
  hint: 'Спички сырые. Впусти свет через окно и используй лупу со столика',
  winText: 'Физика снова на нашей стороне. Теперь дома тепло и уютно!',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l14-scene" id="l14-scene">
        <!-- 2.5D Daytime Living Room: striped wall 0-60%, plinth at 60%, parquet 60-100% -->
        <div class="l14-room-bg" aria-hidden="true">
          <div class="l14-wall"></div>
          <div class="l14-plinth"></div>
          <div class="l14-floor"></div>
        </div>

        <!-- Volumetric golden sunbeam cone shining directly onto fireplace logs -->
        <div class="l14-sunbeam" id="l14-sunbeam" aria-hidden="true">
          <span class="l14-dust l14-dust--1"></span>
          <span class="l14-dust l14-dust--2"></span>
          <span class="l14-dust l14-dust--3"></span>
        </div>

        <!-- Left Large Wooden Window (top 12-48%) with brass rod & pleated burgundy curtain -->
        <div class="l14-window-unit">
          <div class="l14-rod" aria-hidden="true">
            <span class="l14-rod-ring"></span>
            <span class="l14-rod-ring"></span>
            <span class="l14-rod-ring"></span>
            <span class="l14-rod-ring"></span>
          </div>
          <div class="l14-window" id="l14-window">
            <div class="l14-window-glass">
              <!-- Bright winter birch landscape outside -->
              <svg viewBox="0 0 112 140" width="100%" height="100%" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="l14SkyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#3d9eff"/>
                    <stop offset="55%" stop-color="#8fd4ff"/>
                    <stop offset="100%" stop-color="#e3f6ff"/>
                  </linearGradient>
                  <radialGradient id="l14SunGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#fffce0"/>
                    <stop offset="55%" stop-color="#ffe066" stop-opacity="0.85"/>
                    <stop offset="100%" stop-color="#ffe066" stop-opacity="0"/>
                  </radialGradient>
                </defs>
                <rect width="112" height="140" fill="url(#l14SkyGrad)"/>
                <circle cx="82" cy="30" r="26" fill="url(#l14SunGlow)"/>
                <circle cx="82" cy="30" r="13" fill="#fff9c4"/>
                <!-- Distant snowy pines -->
                <polygon points="18,96 28,64 38,96" fill="#4f839c" opacity="0.65"/>
                <polygon points="84,98 96,60 108,98" fill="#4f839c" opacity="0.6"/>
                <!-- Birch trunks -->
                <rect x="20" y="24" width="11" height="90" fill="#f7faff"/>
                <path d="M20 40 H27 M22 56 H30 M20 74 H28 M23 92 H31" stroke="#334155" stroke-width="2.2"/>
                <rect x="58" y="34" width="9" height="82" fill="#eef4fa"/>
                <path d="M58 48 H64 M60 66 H67 M58 84 H65" stroke="#334155" stroke-width="2"/>
                <!-- Snowdrifts -->
                <path d="M0 108 Q52 94 112 108 L112 140 L0 140 Z" fill="#ffffff"/>
                <path d="M0 116 Q60 108 112 118 L112 140 L0 140 Z" fill="#d9eeff"/>
                <!-- Wooden window mullions -->
                <rect x="54" y="0" width="4" height="140" fill="#7c4b2b"/>
                <rect x="0" y="72" width="112" height="4" fill="#7c4b2b"/>
              </svg>
            </div>
            <!-- Heavy pleated burgundy curtain with golden tie-back tassel (NO text/card!) -->
            <div class="l14-curtain" id="l14-curtain" aria-label="Тяжёлая штора — открой свайпом или тапом">
              <svg viewBox="0 0 112 140" width="100%" height="100%" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="l14CurtainFold" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#611224"/>
                    <stop offset="14%" stop-color="#9b223d"/>
                    <stop offset="28%" stop-color="#6b1528"/>
                    <stop offset="44%" stop-color="#a82844"/>
                    <stop offset="60%" stop-color="#681427"/>
                    <stop offset="76%" stop-color="#9f243f"/>
                    <stop offset="90%" stop-color="#5e1122"/>
                    <stop offset="100%" stop-color="#871c34"/>
                  </linearGradient>
                  <linearGradient id="l14CurtainShade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="rgba(0,0,0,0.22)"/>
                    <stop offset="40%" stop-color="rgba(255,210,160,0.06)"/>
                    <stop offset="100%" stop-color="rgba(0,0,0,0.34)"/>
                  </linearGradient>
                </defs>
                <rect width="112" height="140" fill="url(#l14CurtainFold)"/>
                <rect width="112" height="140" fill="url(#l14CurtainShade)"/>
                <!-- Bottom golden hem embroidery -->
                <rect x="0" y="131" width="112" height="4" fill="#d9a13b" opacity="0.85"/>
                <!-- Golden tie-back cord & tassel -->
                <path d="M0 84 Q56 96 112 80" stroke="#f0be4d" stroke-width="3.2" fill="none"/>
                <circle cx="88" cy="85" r="5" fill="#ffd978" stroke="#9e6d17" stroke-width="1.2"/>
                <path d="M84 90 L81 108 L95 108 L92 90 Z" fill="#e5a934"/>
                <path d="M85 93 V107 M88 93 V107 M91 93 V107" stroke="#9e6d17" stroke-width="1"/>
              </svg>
            </div>
          </div>
          <div class="l14-windowsill" aria-hidden="true"></div>
        </div>

        <!-- Large Stone Fireplace Grounded on the Floor (top 26-64%, right side) -->
        <div class="l14-fireplace-unit">
          <!-- Mantelpiece Easter Eggs resting on carved shelf -->
          <div class="l14-mantel-props">
            <!-- Easter Egg 2: Glass snow globe -->
            <button type="button" class="prop-btn l14-globe-btn" id="l14-globe" aria-label="Снежный шар на полке">
              <svg viewBox="0 0 38 42" width="36" height="40" fill="none" aria-hidden="true">
                <ellipse cx="19" cy="39" rx="11" ry="2.4" fill="rgba(0,0,0,0.35)"/>
                <circle cx="19" cy="17" r="14" fill="rgba(165,228,255,0.45)" stroke="#d9f4ff" stroke-width="1.8"/>
                <polygon points="19,9 12,22 26,22" fill="#1e7d54"/>
                <path d="M12 13 Q15 9 20 10" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
                <circle cx="14" cy="14" r="1.3" fill="#fff"/><circle cx="24" cy="15" r="1.3" fill="#fff"/>
                <rect x="9" y="30" width="20" height="8" rx="3" fill="#8f2d38" stroke="#ffd56b" stroke-width="1.1"/>
              </svg>
            </button>

            <!-- Easter Egg 4: Unlit brass candlestick -->
            <button type="button" class="prop-btn l14-candle-btn" id="l14-candle" aria-label="Подсвечник со свечой">
              <svg viewBox="0 0 32 42" width="30" height="40" fill="none" aria-hidden="true">
                <ellipse cx="16" cy="39" rx="9" ry="2.2" fill="rgba(0,0,0,0.35)"/>
                <line x1="16" y1="6" x2="16" y2="11" stroke="#333" stroke-width="1.6"/>
                <rect x="11" y="11" width="10" height="19" rx="2" fill="#fff5df" stroke="#e5c88f" stroke-width="1.2"/>
                <path d="M11 16 Q14 19 16 15" stroke="#f0d9a8" stroke-width="1.4" fill="none"/>
                <rect x="7" y="30" width="18" height="4" rx="2" fill="#f0b63e"/>
                <rect x="12" y="34" width="8" height="4" rx="1" fill="#c9861c"/>
              </svg>
            </button>
          </div>

          <div class="l14-fireplace" id="l14-fireplace" aria-label="Камин с берёзовыми дровами">
            <svg viewBox="0 0 166 170" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" fill="none" aria-hidden="true">
              <defs>
                <pattern id="l14Stone" width="22" height="14" patternUnits="userSpaceOnUse">
                  <rect width="22" height="14" fill="#5e504e"/>
                  <rect x="1.5" y="1.5" width="19" height="11" rx="2.5" fill="#7c6c68"/>
                  <rect x="2" y="2" width="18" height="3" rx="1" fill="#92827d" opacity="0.45"/>
                </pattern>
                <linearGradient id="l14MantelGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#c27a4d"/>
                  <stop offset="55%" stop-color="#8c4e2b"/>
                  <stop offset="100%" stop-color="#5c3119"/>
                </linearGradient>
                <linearGradient id="l14HearthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#918380"/>
                  <stop offset="100%" stop-color="#544846"/>
                </linearGradient>
              </defs>
              <!-- Ground contact shadow on floor -->
              <ellipse cx="83" cy="162" rx="76" ry="7" fill="rgba(0,0,0,0.44)"/>
              <!-- Stone chimney body -->
              <rect x="14" y="22" width="138" height="128" rx="5" fill="url(#l14Stone)" stroke="#a3938e" stroke-width="2"/>
              <!-- Carved wooden mantelpiece -->
              <rect x="4" y="10" width="158" height="15" rx="4" fill="url(#l14MantelGrad)" stroke="#d9996b" stroke-width="1.6"/>
              <rect x="10" y="25" width="146" height="5" rx="2" fill="#472310" opacity="0.5"/>
              <!-- Stone hearth slab resting solidly on floor -->
              <rect x="6" y="146" width="154" height="14" rx="4" fill="url(#l14HearthGrad)" stroke="#b3a4a0" stroke-width="1.6"/>
              <!-- Deep firebox arch -->
              <path d="M36 146 V68 Q83 38 130 68 V146 Z" fill="#171119" stroke="#473c3a" stroke-width="2"/>
              <!-- Crumpled newspaper + realistic birch logs -->
              <path d="M56 136 Q68 122 84 132 Q96 122 108 136 Z" fill="#dce4f0" opacity="0.86"/>
              <rect x="46" y="122" width="74" height="14" rx="6" fill="#f2f4f7" stroke="#b5bdc9" stroke-width="1.2"/>
              <path d="M58 124 V134 M76 123 V131 M94 126 V135 M108 124 V132" stroke="#2d3645" stroke-width="2.2"/>
              <rect x="54" y="110" width="58" height="13" rx="6" fill="#e8ecf2" stroke="#b5bdc9" stroke-width="1.2"/>
              <path d="M66 112 V121 M84 112 V119 M98 114 V121" stroke="#2d3645" stroke-width="2"/>
              <!-- Focus flash & live fire -->
              <circle class="l14-focus-dot" cx="83" cy="118" r="10" fill="#fff9cc"/>
              <g class="l14-fire-group" id="l14-fire-group">
                <path class="l4-flame" d="M54 128 C46 102 64 74 83 58 C102 74 120 102 112 128 Z" fill="#ff7a1a"/>
                <path class="l4-flame" d="M66 128 C60 108 74 90 83 80 C92 90 106 108 100 128 Z" fill="#ffe066" style="animation-delay:0.25s"/>
              </g>
            </svg>
          </div>
        </div>

        <!-- Easter Egg 3: Large plush tufted cat cushion on floor in front of fireplace -->
        <button type="button" class="prop-btn l14-pillow-btn" id="l14-pillow" aria-label="Подушка для кота">
          <svg viewBox="0 0 124 62" width="116" height="58" fill="none" aria-hidden="true">
            <defs>
              <radialGradient id="l14PillowGrad" cx="45%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#e34b69"/>
                <stop offset="65%" stop-color="#b52845"/>
                <stop offset="100%" stop-color="#7a1529"/>
              </radialGradient>
            </defs>
            <ellipse cx="62" cy="52" rx="52" ry="8" fill="rgba(0,0,0,0.4)"/>
            <!-- Lower rim of plush pillow -->
            <ellipse cx="62" cy="36" rx="54" ry="20" fill="#7a1529"/>
            <!-- Main plump velvet top -->
            <ellipse cx="62" cy="30" rx="54" ry="20" fill="url(#l14PillowGrad)" stroke="#ff9cb0" stroke-width="1.6"/>
            <!-- Decorative stitching & central tuft button -->
            <ellipse cx="62" cy="30" rx="44" ry="14" stroke="#ffd1db" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.55"/>
            <path d="M62 29 L34 22 M62 29 L90 22 M62 29 L40 39 M62 29 L84 39" stroke="#751529" stroke-width="1.6" opacity="0.45"/>
            <circle cx="62" cy="29" r="5" fill="#f0b63e" stroke="#8f5814" stroke-width="1.3"/>
          </svg>
        </button>

        <!-- Wet open cardboard matchbox lying in a blue puddle on the parquet (NO card/text!) -->
        <button type="button" class="prop-btn l14-matches" id="l14-matches" aria-label="Мокрый коробок спичек в луже">
          <svg viewBox="0 0 92 64" width="88" height="60" fill="none" aria-hidden="true">
            <defs>
              <radialGradient id="l14PuddleGrad" cx="48%" cy="48%" r="54%">
                <stop offset="0%" stop-color="#8de2ff" stop-opacity="0.88"/>
                <stop offset="70%" stop-color="#3fa2d9" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="#226e9e" stop-opacity="0.55"/>
              </radialGradient>
              <linearGradient id="l14BoxTop" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#f2c46d"/>
                <stop offset="100%" stop-color="#c98e38"/>
              </linearGradient>
            </defs>
            <!-- Shimmering water puddle on parquet -->
            <path d="M12 42 C6 30 22 20 44 22 C66 20 86 28 84 42 C82 54 60 60 38 58 C20 57 14 50 12 42 Z" fill="url(#l14PuddleGrad)" stroke="#bfefff" stroke-width="1.3"/>
            <ellipse cx="28" cy="36" rx="8" ry="2.4" fill="#ffffff" opacity="0.55"/>
            <ellipse cx="68" cy="48" rx="6" ry="1.8" fill="#ffffff" opacity="0.45"/>
            <!-- Inner cardboard tray pushed slightly open -->
            <polygon points="44,24 72,30 64,45 36,39" fill="#f7e3b5" stroke="#9e743c" stroke-width="1.3"/>
            <!-- Wooden matchsticks with red tips -->
            <line x1="48" y1="30" x2="64" y2="33" stroke="#d9b273" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="65" cy="33" r="2.6" fill="#d93232"/>
            <line x1="45" y1="35" x2="61" y2="38" stroke="#d9b273" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="62" cy="38" r="2.6" fill="#d93232"/>
            <line x1="42" y1="39" x2="57" y2="42" stroke="#d9b273" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="58" cy="42" r="2.6" fill="#d93232"/>
            <!-- Outer matchbox sleeve with striker strip -->
            <polygon points="20,25 49,31 41,47 12,41" fill="url(#l14BoxTop)" stroke="#7a4c1b" stroke-width="1.4"/>
            <polygon points="12,41 41,47 41,53 12,47" fill="#592e1a"/>
            <!-- Red label emblem on sleeve -->
            <polygon points="24,29 43,33 38,42 19,38" fill="#c93636" opacity="0.9"/>
            <circle cx="31" cy="35" r="3.2" fill="#ffe066"/>
            <!-- Wet droplets on box -->
            <circle cx="29" cy="32" r="1.8" fill="#c7f2ff"/>
            <circle cx="52" cy="28" r="1.5" fill="#c7f2ff"/>
          </svg>
        </button>

        <!-- 2.5D Wooden Side Table WITH LEGS (bottom-right) holding Brass Loupe & Ceramic Mug -->
        <div class="l14-table">
          <div class="l14-table-items">
            <!-- Brass Magnifying Glass (generous hitbox >= 58x58) -->
            <div class="l14-loupe" id="l14-loupe" aria-label="Латунная лупа">
              <svg viewBox="0 0 66 66" width="60" height="60" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="l14GlassGrad" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="0.78"/>
                    <stop offset="45%" stop-color="#a8e6ff" stop-opacity="0.48"/>
                    <stop offset="100%" stop-color="#5bb8e6" stop-opacity="0.32"/>
                  </radialGradient>
                </defs>
                <ellipse cx="32" cy="60" rx="20" ry="4" fill="rgba(0,0,0,0.34)"/>
                <line x1="40" y1="40" x2="58" y2="58" stroke="#6e3c1f" stroke-width="7.5" stroke-linecap="round"/>
                <line x1="40" y1="40" x2="56" y2="56" stroke="#a66238" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="27" cy="27" r="19" fill="url(#l14GlassGrad)" stroke="#f0b63e" stroke-width="4.4"/>
                <circle cx="27" cy="27" r="15.5" stroke="#fff3b0" stroke-width="1.2" opacity="0.7"/>
                <path d="M17 20 Q21 14 28 16" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>
              </svg>
            </div>
            <!-- Easter Egg 1: Ceramic mug (pure SVG, no emoji!) -->
            <button type="button" class="prop-btn l14-cup" id="l14-cup" aria-label="Керамическая кружка">
              <svg viewBox="0 0 48 44" width="44" height="40" fill="none" aria-hidden="true">
                <ellipse cx="21" cy="40" rx="14" ry="3.2" fill="rgba(0,0,0,0.34)"/>
                <path d="M33 17 C42 17 42 30 33 30" stroke="#e8e1d3" stroke-width="4" fill="none" stroke-linecap="round"/>
                <rect x="8" y="12" width="26" height="27" rx="6" fill="#f0eadc" stroke="#c7b89c" stroke-width="1.4"/>
                <rect x="8" y="21" width="26" height="7" fill="#c9404b"/>
                <ellipse cx="21" cy="13" rx="12" ry="3.5" fill="#6b3e26" stroke="#fff8eb" stroke-width="1.2"/>
              </svg>
            </button>
          </div>
          <!-- 2.5D Wooden table with tabletop, apron, and 4 legs grounded on floor -->
          <svg class="l14-table-svg" viewBox="0 0 162 84" width="162" height="84" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="l14TableTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#c98552"/>
                <stop offset="100%" stop-color="#9c5d32"/>
              </linearGradient>
              <linearGradient id="l14LegGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#5e3318"/>
                <stop offset="50%" stop-color="#8c5029"/>
                <stop offset="100%" stop-color="#4d2812"/>
              </linearGradient>
            </defs>
            <!-- Floor shadows under legs -->
            <ellipse cx="81" cy="78" rx="68" ry="5.5" fill="rgba(0,0,0,0.4)"/>
            <!-- Back legs -->
            <rect x="30" y="26" width="9" height="44" rx="2" fill="#4f2913"/>
            <rect x="123" y="26" width="9" height="44" rx="2" fill="#4f2913"/>
            <!-- Front legs -->
            <rect x="14" y="26" width="11" height="52" rx="2.5" fill="url(#l14LegGrad)"/>
            <rect x="137" y="26" width="11" height="52" rx="2.5" fill="url(#l14LegGrad)"/>
            <!-- Under-table apron -->
            <rect x="20" y="24" width="122" height="12" rx="2" fill="#6e3c1d"/>
            <!-- Angled 2.5D tabletop -->
            <polygon points="16,4 146,4 158,20 4,20" fill="url(#l14TableTop)" stroke="#e0a472" stroke-width="1.5"/>
            <rect x="4" y="20" width="154" height="8" rx="2.5" fill="#7d4623"/>
          </svg>
        </div>
      </div>
    `;

    const sceneEl = container.querySelector('#l14-scene');
    const curtainEl = container.querySelector('#l14-curtain');
    const sunbeamEl = container.querySelector('#l14-sunbeam');
    const fireplaceEl = container.querySelector('#l14-fireplace');
    const matchesBtn = container.querySelector('#l14-matches');
    const loupeEl = container.querySelector('#l14-loupe');
    const cupBtn = container.querySelector('#l14-cup');
    const globeBtn = container.querySelector('#l14-globe');
    const pillowBtn = container.querySelector('#l14-pillow');
    const candleBtn = container.querySelector('#l14-candle');

    let sunIn = false;
    let lit = false;
    let winTimer = null;

    const bounce = (el) => {
      el.classList.remove('is-prop-hop');
      void el.offsetWidth;
      el.classList.add('is-prop-hop');
    };

    const openCurtain = () => {
      if (sunIn) return;
      sunIn = true;
      curtainEl.classList.add('is-open');
      sunbeamEl.classList.add('is-visible');
      ctx.sfx?.snap?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(curtainEl, { type: 'star', count: 8, spread: 48 });
      const r = curtainEl.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 12, 'Какой яркий солнечный луч! ☀️');
    };

    const curtainDrag = makeDraggable(curtainEl, {
      snapBack: false,
      threshold: 5,
      onTap: openCurtain,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onMove({ distance }) {
        if (distance >= 18) {
          openCurtain();
          curtainDrag.setDisabled(true);
        }
      },
    });

    const onMatchesClick = () => {
      bounce(matchesBtn);
      ctx.sfx?.error?.();
      ctx.haptic.impact('light');
      const r = matchesBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 16, r.top, 'Отсырели напрочь, не чиркают!');
    };

    const onCupClick = () => {
      bounce(cupBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = cupBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.top, 'Чай остыл, пока искали спички');
    };

    const onGlobeClick = () => {
      bounce(globeBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(globeBtn, { type: 'snow', count: 8, spread: 40 });
      const r = globeBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Снежная буря в миниатюре');
    };

    const onPillowClick = () => {
      bounce(pillowBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = pillowBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Забронировано под вечерний чилл');
    };

    const onCandleClick = () => {
      bounce(candleBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = candleBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 16, r.top, 'Сначала главный огонь, потом романтика');
    };

    const loupeDrag = makeDraggable(loupeEl, {
      targets: [fireplaceEl],
      snapBack: true,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onMove({ hitTarget }) { fireplaceEl.classList.toggle('is-hover', Boolean(hitTarget)); },
      onEnd({ hitTarget }) {
        fireplaceEl.classList.remove('is-hover');
        if (!hitTarget || lit) return false;
        const r = fireplaceEl.getBoundingClientRect();

        if (!sunIn) {
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Слишком темно — сначала открой штору!');
          return false;
        }

        lit = true;
        loupeDrag.setDisabled(true);
        sceneEl.classList.add('is-lit');
        fireplaceEl.classList.add('is-lit');
        ctx.sfx?.merge?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(fireplaceEl, {
          type: 'sparkle',
          count: 14,
          colors: ['#ff8826', '#ffe066', '#ff4757', '#ffffff'],
          spread: 70,
        });
        ctx.showBubble?.(r.left + r.width / 2, r.top, 'Луч сфокусирован! Огонь горит! 🔥');

        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 850);
        return true;
      },
    });

    matchesBtn.addEventListener('click', onMatchesClick);
    cupBtn.addEventListener('click', onCupClick);
    globeBtn.addEventListener('click', onGlobeClick);
    pillowBtn.addEventListener('click', onPillowClick);
    candleBtn.addEventListener('click', onCandleClick);

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      matchesBtn.removeEventListener('click', onMatchesClick);
      cupBtn.removeEventListener('click', onCupClick);
      globeBtn.removeEventListener('click', onGlobeClick);
      pillowBtn.removeEventListener('click', onPillowClick);
      candleBtn.removeEventListener('click', onCandleClick);
      curtainDrag.destroy();
      loupeDrag.destroy();
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level14;
