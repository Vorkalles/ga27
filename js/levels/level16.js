import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const level16 = {
  id: 16,
  title: 'Поймай падающую звезду',
  task: 'Поймай падающую звезду и загадай желание!',
  hint: 'На лету звезду не поймать. Попробуй остановить время — присмотрись к часам на перилах',
  winText: 'Время остановлено, желание загадано! Обязательно сбудется ✨',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l16-scene" id="l16-scene">
        <!-- Time-freeze blue-violet wave overlay -->
        <div class="l16-time-wave" id="l16-time-wave" aria-hidden="true"></div>

        <!-- Deep starry sky with Milky Way glow & distant snowy city skyline -->
        <div class="l16-sky" id="l16-sky">
          <div class="l16-milky-way" aria-hidden="true"></div>
          <svg class="l16-sky-bg" viewBox="0 0 360 260" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <circle cx="38" cy="36" r="1.5" fill="#fff" opacity="0.85"/>
            <circle cx="114" cy="22" r="1.8" fill="#ffe98a" opacity="0.9"/>
            <circle cx="188" cy="48" r="1.2" fill="#cfe9ff" opacity="0.75"/>
            <circle cx="246" cy="28" r="1.6" fill="#fff" opacity="0.8"/>
            <circle cx="72" cy="96" r="1.3" fill="#cfe9ff" opacity="0.7"/>
            <circle cx="304" cy="112" r="1.4" fill="#ffe98a" opacity="0.8"/>
            <path d="M0 260 V218 H38 V196 H78 V222 H112 V188 H154 V216 H194 V198 H238 V224 H278 V192 H324 V214 H360 V260 Z" fill="#09132e"/>
            <rect x="48" y="206" width="5" height="7" fill="#ffe58f" opacity="0.7"/>
            <rect x="122" y="198" width="6" height="8" fill="#ffe58f" opacity="0.75"/>
            <rect x="288" y="202" width="6" height="8" fill="#9be7ff" opacity="0.65"/>
          </svg>

          <div class="l16-time-badge" id="l16-time-badge">⏱️ Время идёт</div>

          <!-- Easter Egg 3: Crescent moon in upper right sky -->
          <button type="button" class="prop-btn l16-moon-btn" id="l16-moon" aria-label="Полумесяц в небе">
            <svg viewBox="0 0 46 46" width="42" height="42" fill="none" aria-hidden="true">
              <path d="M29 7 A15 15 0 1 0 36 33 A11.5 11.5 0 1 1 29 7 Z" fill="#ffe98a" stroke="#fff9d6" stroke-width="1.2"/>
            </svg>
          </button>

          <!-- Fast shooting star comet -->
          <button type="button" class="l16-star" id="l16-star" aria-label="Падающая звезда">
            <span class="l16-star-tail"></span>
            <span class="l16-star-core">⭐</span>
          </button>
        </div>

        <!-- 2.5D Balcony with wrought-iron railings, fairy lights, telescope, blanket, cocoa & brass alarm clock -->
        <div class="l16-balcony">
          <!-- Easter Egg 1: Brass telescope on tripod (left) -->
          <button type="button" class="prop-btn l16-telescope-btn" id="l16-telescope" aria-label="Латунный телескоп">
            <svg viewBox="0 0 58 66" width="50" height="58" fill="none" aria-hidden="true">
              <ellipse cx="29" cy="61" rx="18" ry="4" fill="rgba(0,0,0,0.36)"/>
              <line x1="28" y1="30" x2="14" y2="60" stroke="#47556e" stroke-width="3" stroke-linecap="round"/>
              <line x1="28" y1="30" x2="42" y2="60" stroke="#47556e" stroke-width="3" stroke-linecap="round"/>
              <line x1="28" y1="30" x2="28" y2="60" stroke="#2d384d" stroke-width="2.6" stroke-linecap="round"/>
              <g transform="rotate(-24 28 24)">
                <rect x="8" y="18" width="40" height="12" rx="4" fill="#d99a32" stroke="#ffe599" stroke-width="1.5"/>
                <rect x="44" y="16" width="8" height="16" rx="2.5" fill="#7be0ff" stroke="#ffe599" stroke-width="1.4"/>
              </g>
            </svg>
          </button>

          <!-- Easter Egg 2: Folded knitted blanket on railing -->
          <button type="button" class="prop-btn l16-blanket-btn" id="l16-blanket" aria-label="Вязаный плед на перилах">
            <svg viewBox="0 0 50 38" width="44" height="34" fill="none" aria-hidden="true">
              <rect x="4" y="6" width="42" height="26" rx="7" fill="#c9364e" stroke="#ff9aa8" stroke-width="1.5"/>
              <path d="M6 15 H44 M6 23 H44" stroke="#ffe98a" stroke-width="2.2" stroke-dasharray="4 3"/>
            </svg>
          </button>

          <!-- Right tabletop: Hot cocoa mug (Easter Egg 4) + Vintage brass alarm clock + Battery -->
          <div class="l16-clock-box" id="l16-clock-box">
            <!-- Easter Egg 4: Hot cocoa with steam that FREEZES when time stops -->
            <button type="button" class="prop-btn l16-cocoa-btn" id="l16-cocoa" aria-label="Кружка горячего какао">
              <svg viewBox="0 0 46 54" width="42" height="48" fill="none" aria-hidden="true">
                <ellipse cx="22" cy="49" rx="14" ry="3.5" fill="rgba(0,0,0,0.34)"/>
                <path class="l16-steam" d="M16 16 C13 10 19 7 16 2" stroke="#fff4d6" stroke-width="2.2" stroke-linecap="round"/>
                <path class="l16-steam" d="M26 15 C23 9 29 6 26 1" stroke="#fff4d6" stroke-width="2.2" stroke-linecap="round" style="animation-delay:0.55s"/>
                <path d="M34 26 C42 26 42 39 34 39" stroke="#e63950" stroke-width="3.8" fill="none"/>
                <rect x="8" y="20" width="27" height="27" rx="6" fill="#d9384e" stroke="#ff9aa8" stroke-width="1.4"/>
                <ellipse cx="21.5" cy="22" rx="11" ry="3.2" fill="#5e321a"/>
              </svg>
            </button>

            <!-- Vintage brass alarm clock -->
            <button type="button" class="prop-btn l16-clock" id="l16-clock" aria-label="Винтажные настольные часы">
              <svg viewBox="0 0 84 86" width="76" height="78" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="l16Brass" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#fff0a6"/>
                    <stop offset="50%" stop-color="#e5a530"/>
                    <stop offset="100%" stop-color="#9e650d"/>
                  </linearGradient>
                </defs>
                <ellipse cx="42" cy="80" rx="26" ry="4.5" fill="rgba(0,0,0,0.38)"/>
                <!-- Alarm bells -->
                <circle cx="20" cy="18" r="10" fill="url(#l16Brass)"/>
                <circle cx="64" cy="18" r="10" fill="url(#l16Brass)"/>
                <circle cx="42" cy="46" r="32" fill="#172b5c" stroke="url(#l16Brass)" stroke-width="5"/>
                <circle cx="42" cy="46" r="24" fill="#0d1a3b"/>
                <path d="M24 34 Q34 22 50 26" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.28"/>
                <line x1="42" y1="46" x2="42" y2="30" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
                <line x1="42" y1="46" x2="55" y2="46" stroke="#ffd56b" stroke-width="2.4" stroke-linecap="round"/>
                <line class="l16-sec-hand" x1="42" y1="46" x2="42" y2="26" stroke="#ff5e6c" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="42" cy="46" r="3.2" fill="#ffe98a"/>
              </svg>
              <span class="l16-clock-hint" id="l16-clock-hint">Отсек (тап)</span>
            </button>

            <!-- Enlarged 52x52+ draggable black-and-gold AA battery -->
            <div class="l16-battery-slot is-hidden-bat" id="l16-battery-slot">
              <div class="l16-battery" id="l16-battery" aria-label="Батарейка AA из часов">
                <svg viewBox="0 0 60 34" width="56" height="32" fill="none" aria-hidden="true">
                  <rect x="2" y="4" width="48" height="26" rx="5" fill="#181c26" stroke="#ffd56b" stroke-width="2"/>
                  <rect x="2" y="4" width="18" height="26" rx="4" fill="#f0b63e"/>
                  <rect x="50" y="10" width="7" height="14" rx="2" fill="#cfd8e6"/>
                  <text x="34" y="21" text-anchor="middle" fill="#ffe98a" font-size="11" font-weight="900" font-family="sans-serif">AA +</text>
                </svg>
                <small>Вытащи!</small>
              </div>
            </div>
          </div>

          <!-- Wrought-iron railing with snow caps & warm garland -->
          <div class="l16-railing" aria-hidden="true">
            <span class="l16-rail-snow"></span>
            <span class="l16-rail-lights"></span>
          </div>
          <div class="l16-balcony-tiles" aria-hidden="true"></div>
        </div>
      </div>
    `;

    const sceneEl = container.querySelector('#l16-scene');
    const timeWaveEl = container.querySelector('#l16-time-wave');
    const timeBadge = container.querySelector('#l16-time-badge');
    const starBtn = container.querySelector('#l16-star');
    const clockBtn = container.querySelector('#l16-clock');
    const clockHint = container.querySelector('#l16-clock-hint');
    const batterySlot = container.querySelector('#l16-battery-slot');
    const batteryEl = container.querySelector('#l16-battery');
    const telescopeBtn = container.querySelector('#l16-telescope');
    const blanketBtn = container.querySelector('#l16-blanket');
    const moonBtn = container.querySelector('#l16-moon');
    const cocoaBtn = container.querySelector('#l16-cocoa');

    let clockOpen = false;
    let timeFrozen = false;
    let won = false;
    let winTimer = null;

    const bounce = (el) => {
      el.classList.remove('is-prop-hop');
      void el.offsetWidth;
      el.classList.add('is-prop-hop');
    };

    // 4 Easter Eggs
    const onTelescopeClick = () => {
      bounce(telescopeBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(telescopeBtn, { type: 'sparkle', count: 6, colors: ['#9be7ff', '#ffffff'], spread: 34 });
      const r = telescopeBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.top, 'Вижу, как в соседнем доме уже режут салаты');
    };

    const onBlanketClick = () => {
      bounce(blanketBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = blanketBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Согревает даже под открытым небом');
    };

    const onMoonClick = () => {
      bounce(moonBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(moonBtn, { type: 'star', count: 8, spread: 44 });
      const r = moonBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.bottom + 10, 'Луна сегодня работает фотографом');
    };

    const onCocoaClick = () => {
      bounce(cocoaBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = cocoaBtn.getBoundingClientRect();
      ctx.showBubble?.(
        r.left + r.width / 2,
        r.top,
        timeFrozen ? 'Даже пар застыл в воздухе!' : 'Осторожно, пар идёт!'
      );
    };

    const onStarClick = () => {
      if (won) return;
      const r = starBtn.getBoundingClientRect();
      if (!timeFrozen) {
        ctx.sfx?.error?.();
        ctx.haptic.impact('light');
        ctx.showBubble?.(r.left + r.width / 2, r.bottom + 14, 'Слишком быстро! Не успеть!');
        return;
      }

      won = true;
      starBtn.classList.add('is-caught');
      ctx.sfx?.merge?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(starBtn, { type: 'star', count: 14, spread: 84 });
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Желание загадано! ✨');

      winTimer = setTimeout(() => {
        ctx.completeLevel();
      }, 780);
    };

    const onClockClick = () => {
      if (clockOpen || timeFrozen) return;
      clockOpen = true;
      batterySlot.classList.remove('is-hidden-bat');
      clockHint.textContent = 'Отсек открыт';
      ctx.sfx?.snap?.();
      ctx.haptic.impact('medium');
      const r = clockBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Внутри батарейка! Вытащи её в сторону');
    };

    const batteryDrag = makeDraggable(batteryEl, {
      snapBack: false,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onMove({ distance }) {
        if (!timeFrozen && distance >= 44) {
          timeFrozen = true;
          sceneEl.classList.add('is-frozen');
          document.body.classList.add('is-time-paused');
          timeWaveEl.classList.add('is-active');
          timeBadge.textContent = '⏸ Время остановлено';
          clockHint.textContent = 'Стоп-кадр ✓';
          ctx.sfx?.merge?.();
          ctx.haptic.impact('medium');
          ctx.particles?.spawnFromElement?.(starBtn, { type: 'sparkle', count: 12, colors: ['#ffe98a', '#70e4ff', '#ffffff'], spread: 64 });
          const r = starBtn.getBoundingClientRect();
          ctx.showBubble?.(r.left + r.width / 2, r.bottom + 16, 'Звезда застыла! Тапни и загадай желание ✨');
        }
      },
    });

    telescopeBtn.addEventListener('click', onTelescopeClick);
    blanketBtn.addEventListener('click', onBlanketClick);
    moonBtn.addEventListener('click', onMoonClick);
    cocoaBtn.addEventListener('click', onCocoaClick);
    starBtn.addEventListener('click', onStarClick);
    clockBtn.addEventListener('click', onClockClick);

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      document.body.classList.remove('is-time-paused');
      telescopeBtn.removeEventListener('click', onTelescopeClick);
      blanketBtn.removeEventListener('click', onBlanketClick);
      moonBtn.removeEventListener('click', onMoonClick);
      cocoaBtn.removeEventListener('click', onCocoaClick);
      starBtn.removeEventListener('click', onStarClick);
      clockBtn.removeEventListener('click', onClockClick);
      batteryDrag.destroy();
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level16;
