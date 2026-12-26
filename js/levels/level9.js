import { makeDraggable } from '../drag.js';

let cleanupFn = null;

function renderRaccoonSVG(happy = false, dizzy = false) {
  return `
    <svg viewBox="0 0 92 92" width="84" height="84" fill="none" aria-hidden="true">
      <ellipse cx="46" cy="84" rx="26" ry="5.5" fill="rgba(18,42,84,0.34)"/>
      ${dizzy ? `<text x="46" y="13" text-anchor="middle" fill="#ffe98a" font-size="11" font-weight="900">✦ ★ ✦</text>` : ''}
      <g class="${happy ? '' : 'l9-rac-tail'}">
        <path d="M64 68 Q84 66 82 48" stroke="#68768c" stroke-width="11" stroke-linecap="round" fill="none"/>
        <path d="M70 66 Q78 62 81 54" stroke="#222833" stroke-width="11" stroke-dasharray="5 6" stroke-linecap="round" fill="none"/>
      </g>
      <ellipse cx="46" cy="62" rx="22" ry="18" fill="#7d899e"/>
      <ellipse cx="46" cy="65" rx="13" ry="11" fill="#c7d2e3"/>
      <circle cx="30" cy="26" r="7" fill="#525c70"/>
      <circle cx="62" cy="26" r="7" fill="#525c70"/>
      <ellipse cx="46" cy="38" rx="21" ry="16" fill="#8f9cb3"/>
      <ellipse cx="37" cy="37" rx="8" ry="5.5" fill="#232833"/>
      <ellipse cx="55" cy="37" rx="8" ry="5.5" fill="#232833"/>
      ${
        happy
          ? `<path d="M33 37 Q37 33 41 37" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/>
             <path d="M51 37 Q55 33 59 37" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/>`
          : `<circle cx="37" cy="37" r="2.6" fill="#ffffff"/><circle cx="38" cy="37" r="1.2" fill="#111"/>
             <circle cx="55" cy="37" r="2.6" fill="#ffffff"/><circle cx="56" cy="37" r="1.2" fill="#111"/>`
      }
      <ellipse cx="46" cy="45" rx="8" ry="5.5" fill="#dce4f2"/>
      <circle cx="46" cy="43" r="2.6" fill="#1a1f29"/>
      <path d="M30 26 C36 8 60 8 64 24 Z" fill="#e63950"/>
      <rect x="28" y="23" width="38" height="6" rx="3" fill="#ffffff"/>
      <circle cx="65" cy="22" r="4.5" fill="#ffffff"/>
      ${happy ? `<circle cx="46" cy="66" r="9.5" fill="#ff8c24"/><path d="M46 57 C48 54 52 55 52 58 C49 59 47 59 46 57 Z" fill="#35b368"/>` : ''}
    </svg>
  `;
}

const level9 = {
  id: 9,
  title: 'Перехитри енота-воришку',
  task: 'Не дай хитрому еноту утащить мешок с мандаринами!',
  hint: 'Ловить руками бесполезно. Сделай дорожку скользкой ведром воды, а потом задобри воришку',
  winText: 'Дипломатия и немного гололёда решают всё. Мандарины спасены!',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l9-scene" id="l9-scene">
        <!-- 0-26% Night sky, pines; 24-38% Wooden picket fence; 38-78% Snowy yard & stone walkway; 78-100% Wooden porch -->
        <div class="l9-yard-bg" aria-hidden="true">
          <div class="l9-night">
            <svg class="l9-sky-pines" viewBox="0 0 360 110" preserveAspectRatio="none" fill="none">
              <circle cx="42" cy="22" r="1.5" fill="#fff" opacity="0.8"/>
              <circle cx="136" cy="18" r="1.8" fill="#ffe98a" opacity="0.85"/>
              <circle cx="234" cy="28" r="1.4" fill="#cfe9ff" opacity="0.75"/>
              <polygon points="34,24 12,110 56,110" fill="#11244d"/>
              <polygon points="82,42 62,110 102,110" fill="#162e5e"/>
              <polygon points="318,22 294,110 342,110" fill="#11244d"/>
            </svg>
          </div>

          <!-- 38-78% Snowy yard with side snowdrifts & winding packed-stone walkway (NO dashed box or text!) -->
          <div class="l9-snow-ground">
            <svg class="l9-walkway-svg" viewBox="0 0 360 220" preserveAspectRatio="none" fill="none">
              <defs>
                <linearGradient id="l9SnowYard" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#cbe3fa"/>
                  <stop offset="55%" stop-color="#e3f1ff"/>
                  <stop offset="100%" stop-color="#b8d6f5"/>
                </linearGradient>
              </defs>
              <rect width="360" height="220" fill="url(#l9SnowYard)"/>
              <!-- Winding central walkway from fence down to porch -->
              <path d="M150 0 Q196 68 158 134 T132 220 H248 Q226 146 244 82 T208 0 Z" fill="#8fa8c7" opacity="0.72"/>
              <!-- Stepping stones along walkway -->
              <ellipse cx="182" cy="36" rx="22" ry="8" fill="#7089a8" opacity="0.5"/>
              <ellipse cx="192" cy="84" rx="26" ry="10" fill="#7089a8" opacity="0.5"/>
              <ellipse cx="186" cy="136" rx="30" ry="12" fill="#7089a8" opacity="0.5"/>
              <ellipse cx="184" cy="188" rx="34" ry="12" fill="#7089a8" opacity="0.5"/>
              <!-- Soft snowbank edges -->
              <path d="M0 18 Q64 46 112 220 L0 220 Z" fill="#f2f9ff" opacity="0.7"/>
              <path d="M360 12 Q296 52 254 220 L360 220 Z" fill="#f2f9ff" opacity="0.7"/>
            </svg>
          </div>

          <!-- 78-100% Wooden porch deck with evergreen garland -->
          <div class="l9-porch-deck">
            <div class="l9-porch-garland"></div>
          </div>
        </div>

        <!-- Easter Egg 3: Gnome/snowman hat peeking directly from BEHIND the fence top edge! -->
        <button type="button" class="prop-btn l9-gnome-btn" id="l9-gnome" aria-label="Шапка за забором">
          <svg viewBox="0 0 42 36" width="38" height="32" fill="none" aria-hidden="true">
            <path d="M7 30 C11 10 31 10 35 30 Z" fill="#e63950" stroke="#ff9aa8" stroke-width="1.4"/>
            <circle cx="21" cy="8" r="5" fill="#ffffff"/>
            <rect x="5" y="28" width="32" height="6" rx="3" fill="#ffffff"/>
          </svg>
        </button>

        <!-- 24-38% Continuous wooden picket fence with snow caps spanning full width -->
        <svg class="l9-fence-layer" viewBox="0 0 360 66" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <rect x="0" y="26" width="360" height="7" fill="#5e3c23"/>
          <rect x="0" y="48" width="360" height="7" fill="#4f321c"/>
          ${Array.from({ length: 14 }, (_, i) => {
            const x = i * 26 + 3;
            return `<rect x="${x}" y="12" width="17" height="52" rx="3" fill="#7c5130" stroke="#4d301a" stroke-width="1"/><path d="M${x - 1} 14 Q${x + 8.5} 7 ${x + 18} 14 Z" fill="#eef8ff"/>`;
          }).join('')}
        </svg>

        <!-- Warm lantern spotlight -->
        <div class="l9-lantern-glow" id="l9-lantern-glow" aria-hidden="true"></div>

        <!-- Easter Egg 1: Swaying wrought-iron lantern top-right -->
        <button type="button" class="prop-btn l9-lantern-btn" id="l9-lantern" aria-label="Кованый фонарь">
          <svg viewBox="0 0 42 54" width="36" height="46" fill="none" aria-hidden="true">
            <line x1="21" y1="0" x2="21" y2="14" stroke="#2a3447" stroke-width="3"/>
            <path d="M9 18 Q21 8 33 18 Z" fill="#232c3d" stroke="#5c6f91" stroke-width="1.2"/>
            <polygon points="12,18 30,18 27,42 15,42" fill="#ffe98a" stroke="#232c3d" stroke-width="2"/>
            <rect x="13" y="42" width="16" height="5" rx="2" fill="#232c3d"/>
          </svg>
        </button>

        <!-- Easter Egg 2: Tiny pawprints trail leading from fence straight to raccoon's feet -->
        <button type="button" class="prop-btn l9-pawprints" id="l9-pawprints" aria-label="Следы лапок на снегу">
          <svg viewBox="0 0 74 34" width="70" height="32" fill="none" aria-hidden="true">
            <g fill="#5b84b5" opacity="0.8">
              <circle cx="10" cy="8" r="3"/><circle cx="7" cy="3" r="1.4"/><circle cx="11" cy="2" r="1.4"/><circle cx="14" cy="4" r="1.4"/>
              <circle cx="32" cy="16" r="3.2"/><circle cx="29" cy="11" r="1.4"/><circle cx="33" cy="10" r="1.4"/><circle cx="36" cy="12" r="1.4"/>
              <circle cx="56" cy="24" r="3.4"/><circle cx="53" cy="19" r="1.5"/><circle cx="57" cy="18" r="1.5"/><circle cx="60" cy="20" r="1.5"/>
            </g>
          </svg>
        </button>

        <!-- Easter Egg 4: Snowy pine branch naturally positioned at fence/porch corner without clipping -->
        <button type="button" class="prop-btn l9-branch-btn" id="l9-branch" aria-label="Заснеженная ветка ели">
          <svg viewBox="0 0 64 38" width="58" height="34" fill="none" aria-hidden="true">
            <path d="M62 10 Q38 14 8 24 L26 30 Q44 22 62 24 Z" fill="#1b754f" stroke="#2ea372" stroke-width="1.4"/>
            <path d="M56 10 Q36 10 14 21 Q32 19 54 16 Z" fill="#eef8ff" opacity="0.92"/>
          </svg>
        </button>

        <!-- Burlap sack planted solidly on snow left of walkway (top: 48-64%) -->
        <div class="l9-sack" id="l9-sack" aria-label="Мешок с мандаринами">
          <svg viewBox="0 0 86 88" width="78" height="80" fill="none" aria-hidden="true">
            <defs>
              <pattern id="l9Burlap" width="6" height="6" patternUnits="userSpaceOnUse">
                <rect width="6" height="6" fill="#c79558"/><path d="M0 3 H6 M3 0 V6" stroke="#a6753d" stroke-width="0.9"/>
              </pattern>
            </defs>
            <ellipse cx="43" cy="80" rx="32" ry="6.5" fill="rgba(18,42,84,0.36)"/>
            <path d="M18 34 Q12 76 43 78 Q74 76 68 34 L56 22 H30 Z" fill="url(#l9Burlap)" stroke="#825527" stroke-width="2"/>
            <rect x="44" y="48" width="15" height="13" rx="2" transform="rotate(8 44 48)" fill="#ad7a42" stroke="#6b441d" stroke-width="1.2" stroke-dasharray="2 2"/>
            <rect x="27" y="20" width="32" height="7" rx="3" fill="#e63950"/>
            <circle cx="34" cy="15" r="7.5" fill="#ff8c24"/><circle cx="50" cy="16" r="7.5" fill="#ff9e2c"/>
            <circle cx="42" cy="11" r="7.5" fill="#ff7c1a"/>
            <path d="M42 4 C44 1 49 2 49 5 C46 6 44 6 42 4 Z" fill="#35b368"/>
          </svg>
        </div>

        <!-- Invisible walkway drop zone (lights up softly on bucket hover; freezes into mirror ice sheet!) -->
        <div class="l9-path-zone" id="l9-path-zone" aria-label="Заснеженная тропинка">
          <div class="l9-ice-rink" id="l9-ice-rink"></div>
        </div>

        <!-- Raccoon standing with feet firmly on the walkway right (top: 46-64%) -->
        <div class="l9-raccoon" id="l9-raccoon" aria-label="Хитрый енот">
          ${renderRaccoonSVG(false, false)}
        </div>

        <!-- Porch items standing directly on wooden deck (NO text labels!) -->
        <div class="l9-porch-items">
          <div class="l9-draggable" id="l9-bucket" aria-label="Ведро с водой">
            <svg viewBox="0 0 64 66" width="58" height="60" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="l9Galv" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#7c8da6"/><stop offset="38%" stop-color="#dbe6f5"/>
                  <stop offset="72%" stop-color="#8b9db8"/><stop offset="100%" stop-color="#586780"/>
                </linearGradient>
              </defs>
              <ellipse cx="32" cy="60" rx="20" ry="4.5" fill="rgba(0,0,0,0.4)"/>
              <path d="M14 19 C14 4 50 4 50 19" stroke="#dbe6f5" stroke-width="2.6" fill="none"/>
              <polygon points="10,19 54,19 47,58 17,58" fill="url(#l9Galv)" stroke="#5b6d8a" stroke-width="1.6"/>
              <ellipse cx="32" cy="19" rx="22" ry="5.5" fill="#63d4ff" stroke="#d9f6ff" stroke-width="1.4"/>
              <path d="M22 19 Q32 23 42 19" stroke="#ffffff" stroke-width="1.8" fill="none" opacity="0.7"/>
            </svg>
          </div>

          <div class="l9-bowl-group">
            <div class="l9-draggable l9-tangerine" id="l9-tangerine" aria-label="Мандаринка в миске">
              <svg viewBox="0 0 64 56" width="58" height="50" fill="none" aria-hidden="true">
                <ellipse cx="32" cy="50" rx="22" ry="4.5" fill="rgba(0,0,0,0.38)"/>
                <!-- Porcelain bowl + bright tangerine -->
                <circle cx="24" cy="24" r="11" fill="#ff7c1a"/>
                <circle cx="40" cy="25" r="11" fill="#ff9e2c"/>
                <circle cx="32" cy="21" r="12" fill="#ff8c24"/>
                <path d="M32 9 C32 5 38 4 41 7 C38 10 35 11 32 9 Z" fill="#35b368"/>
                <path d="M10 30 Q32 36 54 30 L48 46 Q32 52 16 46 Z" fill="#eef4ff" stroke="#b5c6e0" stroke-width="1.6"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    `;

    const lanternBtn = container.querySelector('#l9-lantern');
    const lanternGlow = container.querySelector('#l9-lantern-glow');
    const gnomeBtn = container.querySelector('#l9-gnome');
    const pawprintsBtn = container.querySelector('#l9-pawprints');
    const branchBtn = container.querySelector('#l9-branch');
    const pathZone = container.querySelector('#l9-path-zone');
    const iceRink = container.querySelector('#l9-ice-rink');
    const raccoonEl = container.querySelector('#l9-raccoon');
    const bucketEl = container.querySelector('#l9-bucket');
    const tangerineEl = container.querySelector('#l9-tangerine');

    let iceReady = false;
    let won = false;
    let winTimer = null;

    const onLanternClick = () => {
      lanternBtn.classList.remove('is-swing-hard');
      lanternGlow.classList.remove('is-flicker');
      void lanternBtn.offsetWidth;
      lanternBtn.classList.add('is-swing-hard');
      lanternGlow.classList.add('is-flicker');
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = lanternBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 8, 'Атмосфера как в детективе');
    };

    const onPawprintsClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(pawprintsBtn, { type: 'sparkle', count: 7, colors: ['#9be7ff', '#ffffff'], spread: 40 });
      const r = pawprintsBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Улики налицо: пушистые лапки размера S');
    };

    const onGnomeClick = () => {
      gnomeBtn.classList.remove('is-peek-pop');
      void gnomeBtn.offsetWidth;
      gnomeBtn.classList.add('is-peek-pop');
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = gnomeBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Я тут ни при чём, енота не знаю!');
    };

    const onBranchClick = () => {
      branchBtn.classList.remove('is-prop-hop');
      void branchBtn.offsetWidth;
      branchBtn.classList.add('is-prop-hop');
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(branchBtn, { type: 'snow', count: 10, spread: 50 });
      const r = branchBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.top, 'Снежный душ! ❄️');
    };

    lanternBtn.addEventListener('click', onLanternClick);
    pawprintsBtn.addEventListener('click', onPawprintsClick);
    gnomeBtn.addEventListener('click', onGnomeClick);
    branchBtn.addEventListener('click', onBranchClick);

    const onRaccoonPointerDown = (e) => {
      if (won) return;
      e.preventDefault();
      if (!iceReady) {
        ctx.sfx?.error?.();
        ctx.haptic.impact('light');
        raccoonEl.classList.remove('is-hop');
        void raccoonEl.offsetWidth;
        raccoonEl.classList.add('is-hop');
        const r = raccoonEl.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2, r.top, 'Не поймаешь!');
      } else {
        ctx.sfx?.tap?.();
        const r = raccoonEl.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2, r.top, 'Ой, скользко! Дай хоть одну вкусняшку...');
      }
    };
    raccoonEl.addEventListener('pointerdown', onRaccoonPointerDown);

    const bucketDrag = makeDraggable(bucketEl, {
      targets: [pathZone, raccoonEl],
      snapBack: true,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onMove({ hitTarget }) { pathZone.classList.toggle('is-hover', Boolean(hitTarget)); },
      onEnd({ hitTarget }) {
        pathZone.classList.remove('is-hover');
        if (!hitTarget || iceReady) return false;

        iceReady = true;
        bucketEl.classList.add('is-used');
        bucketDrag.setDisabled(true);
        iceRink.classList.add('is-frozen');
        raccoonEl.classList.add('is-slipping');
        raccoonEl.innerHTML = renderRaccoonSVG(false, true);
        ctx.sfx?.snap?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(pathZone, { type: 'snow', count: 12, spread: 64 });
        const r = raccoonEl.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2, r.top, 'Ой-ой! Каток! Буксую на месте!');
        return true;
      },
    });

    const tangerineDrag = makeDraggable(tangerineEl, {
      targets: [raccoonEl, pathZone],
      snapBack: true,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onEnd({ hitTarget }) {
        if (!hitTarget || won) return false;
        const r = raccoonEl.getBoundingClientRect();

        if (!iceReady) {
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          raccoonEl.classList.remove('is-hop');
          void raccoonEl.offsetWidth;
          raccoonEl.classList.add('is-hop');
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Маловато! Сначала останови его!');
          return false;
        }

        won = true;
        tangerineEl.classList.add('is-used');
        tangerineDrag.setDisabled(true);
        raccoonEl.classList.remove('is-slipping');
        raccoonEl.classList.add('is-happy');
        raccoonEl.innerHTML = renderRaccoonSVG(true, false);
        ctx.sfx?.merge?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(raccoonEl, { type: 'heart', count: 12, spread: 64 });
        ctx.showBubble?.(r.left + r.width / 2, r.top, 'Ммм, мандаринка! Мешок не нужен ❤️');

        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 850);
        return true;
      },
    });

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      lanternBtn.removeEventListener('click', onLanternClick);
      pawprintsBtn.removeEventListener('click', onPawprintsClick);
      gnomeBtn.removeEventListener('click', onGnomeClick);
      branchBtn.removeEventListener('click', onBranchClick);
      raccoonEl.removeEventListener('pointerdown', onRaccoonPointerDown);
      bucketDrag.destroy();
      tangerineDrag.destroy();
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level9;
