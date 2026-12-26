import { makeDraggable } from '../drag.js';

let cleanupFn = null;

function renderStarCoinSVG() {
  return `
    <svg class="l13-star-svg" viewBox="0 0 48 48" width="42" height="42" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="l13CoinGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fff7c2"/>
          <stop offset="50%" stop-color="#f7be38"/>
          <stop offset="100%" stop-color="#b8730b"/>
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="url(#l13CoinGrad)" stroke="#fff2ad" stroke-width="2"/>
      <polygon points="24,8 28.2,18 39,19 30.8,25.8 33.4,36.2 24,30.6 14.6,36.2 17.2,25.8 9,19 19.8,18" fill="#fff9db"/>
    </svg>
  `;
}

const level13 = {
  id: 13,
  title: 'Утепли избушку за 5 звёзд',
  task: 'Преврати ледяную избушку в 6-звёздочный уют!',
  hint: 'Перетащи по одной золотой звезде на окно, камин, пол, стену и самого героя',
  winText: 'Из ледяной избушки в 6-звёздочный люкс за 10 секунд!',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l13-scene" id="l13-scene" style="--warmth: 0">
        <!-- 2.5D Log Cabin background + dynamic cold/warm overlays -->
        <div class="l13-cabin-bg" aria-hidden="true">
          <div class="l13-log-wall"></div>
          <div class="l13-plank-floor"></div>
          <div class="l13-cold-tint" id="l13-cold-tint"></div>
          <div class="l13-frost-corners" id="l13-frost-corners"></div>
        </div>

        <!-- Top status bar + Easter Eggs (Thermometer, Rating Plaque, Melting Icicle) -->
        <div class="l13-temp-bar">
          <button type="button" class="prop-btn l13-temp-pill" id="l13-thermo" aria-label="Настенный термометр">
            <span class="l13-mercury-tube" aria-hidden="true"><span class="l13-mercury-fill" id="l13-mercury" style="width:12%"></span></span>
            <span id="l13-temp-pill">🌡️ -20°C</span>
          </button>

          <button type="button" class="prop-btn l13-rating-plaque" id="l13-rating" aria-label="Табличка рейтинга">
            Избушка 0★
          </button>
        </div>

        <!-- Easter Egg 2: Ceiling corner icicle (melts after 3rd star!) -->
        <button type="button" class="prop-btn l13-icicle-btn" id="l13-icicle" aria-label="Сосулька под потолком">
          <svg viewBox="0 0 36 28" width="32" height="24" fill="none" aria-hidden="true">
            <polygon points="4,0 14,0 9,22" fill="#d9f6ff" opacity="0.9"/>
            <polygon points="16,0 28,0 22,27" fill="#ffffff" opacity="0.95"/>
          </svg>
        </button>

        <!-- 5 Upgradeable Cabin Zones -->
        <div class="l13-cabin">
          <!-- Upgrade 4: Bare log wall -> Garland & Wreath -->
          <div class="l13-zone l13-wall" id="l13-wall" data-upgrade="wall" aria-label="Пустая бревенчатая стена">
            <span class="l13-cold-hint">Пустые брёвна</span>
            <div class="l13-warm-deco">
              <span class="l13-wreath">🎄✨</span>
              <span>Гирлянда и хвойный венок</span>
              <span class="l13-wreath">✨🎀</span>
            </div>
          </div>

          <div class="l13-mid-row">
            <!-- Upgrade 1: Cracked drafty window -> Velvet curtains -->
            <div class="l13-zone l13-window" id="l13-window" data-upgrade="window" aria-label="Треснувшее окно">
              <div class="l13-win-cold">
                <svg viewBox="0 0 64 62" width="54" height="52" fill="none" aria-hidden="true">
                  <rect x="4" y="4" width="56" height="54" rx="5" fill="#0d234d" stroke="#7d5336" stroke-width="4"/>
                  <path d="M12 14 L32 30 L24 46" stroke="#bcebff" stroke-width="2" fill="none"/>
                  <path class="l13-draft-line" d="M14 26 Q32 22 50 28" stroke="#c8f1ff" stroke-width="2" stroke-linecap="round" fill="none"/>
                  <path class="l13-draft-line" d="M18 40 Q34 36 52 42" stroke="#c8f1ff" stroke-width="2" stroke-linecap="round" fill="none"/>
                </svg>
                <small>Сквозняк</small>
              </div>
              <div class="l13-win-warm">
                <svg viewBox="0 0 64 62" width="54" height="52" fill="none" aria-hidden="true">
                  <rect x="4" y="4" width="56" height="54" rx="5" fill="#183873" stroke="#b57d51" stroke-width="4"/>
                  <path d="M6 6 H20 Q18 32 10 56 H6 Z" fill="#b83248"/>
                  <path d="M58 6 H44 Q46 32 54 56 H58 Z" fill="#b83248"/>
                  <circle cx="32" cy="24" r="2.2" fill="#ffe98a"/>
                  <circle cx="28" cy="40" r="1.8" fill="#fff"/>
                </svg>
                <small>Тёплые шторы</small>
              </div>
            </div>

            <!-- Upgrade 5: Shivering hero -> Knitted sweater & cocoa -->
            <div class="l13-zone l13-hero" id="l13-hero" data-upgrade="hero" aria-label="Замёрзший герой">
              <div class="l13-hero-cold">
                <span class="l13-shiver-icon">🥶</span>
                <small>В футболке</small>
              </div>
              <div class="l13-hero-warm">
                <span class="l13-cozy-icon">🧣☕</span>
                <small>В свитере!</small>
              </div>
            </div>

            <!-- Upgrade 2: Empty stone fireplace -> Roaring fire -->
            <div class="l13-zone l13-fireplace" id="l13-fireplace" data-upgrade="fireplace" aria-label="Пустой каменный камин">
              <div class="l13-fp-cold">
                <svg viewBox="0 0 64 62" width="54" height="52" fill="none" aria-hidden="true">
                  <rect x="4" y="8" width="56" height="50" rx="5" fill="#596478" stroke="#8593ab" stroke-width="2"/>
                  <path d="M16 58 V30 Q32 18 48 30 V58 Z" fill="#141926"/>
                  <ellipse cx="32" cy="54" rx="12" ry="3" fill="#464f61"/>
                </svg>
                <small>Пустой камин</small>
              </div>
              <div class="l13-fp-warm">
                <svg viewBox="0 0 64 62" width="54" height="52" fill="none" aria-hidden="true">
                  <rect x="4" y="8" width="56" height="50" rx="5" fill="#734538" stroke="#a66c58" stroke-width="2"/>
                  <path d="M16 58 V30 Q32 18 48 30 V58 Z" fill="#1d1216"/>
                  <path class="l4-flame" d="M22 55 C20 42 27 32 32 25 C37 32 44 42 42 55 Z" fill="#ff7a1a"/>
                  <path class="l4-flame" d="M27 55 C26 46 30 39 32 34 C35 39 38 46 37 55 Z" fill="#ffe066" style="animation-delay:0.2s"/>
                </svg>
                <small>Живой огонь!</small>
              </div>
            </div>
          </div>

          <!-- Upgrade 3: Bare wooden floor -> Patterned rug & slippers + Easter Egg 4 (spare logs) -->
          <div class="l13-floor-row">
            <div class="l13-zone l13-floor" id="l13-floor" data-upgrade="floor" aria-label="Голый холодный пол">
              <span class="l13-cold-hint">Холодные доски со щелями</span>
              <div class="l13-warm-deco">🧶 Узорчатый ковёр и пушистые тапочки 🩴</div>
            </div>

            <!-- Easter Egg 4: Spare firewood stack -->
            <button type="button" class="prop-btn l13-logs-btn" id="l13-logs" aria-label="Стопка запасных поленьев">
              <svg viewBox="0 0 46 42" width="42" height="38" fill="none" aria-hidden="true">
                <ellipse cx="23" cy="38" rx="18" ry="3.5" fill="rgba(0,0,0,0.34)"/>
                <circle cx="14" cy="30" r="7" fill="#7d4f2e" stroke="#cfa072" stroke-width="2"/>
                <circle cx="28" cy="30" r="7" fill="#6e4324" stroke="#cfa072" stroke-width="2"/>
                <circle cx="21" cy="19" r="7" fill="#8f5d38" stroke="#e0b88b" stroke-width="2"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Bottom wooden shelf with 5 glossy golden star-coins -->
        <div class="l13-shelf">
          <div class="l13-star" data-star="0" aria-label="Золотая звезда 1">${renderStarCoinSVG()}</div>
          <div class="l13-star" data-star="1" aria-label="Золотая звезда 2">${renderStarCoinSVG()}</div>
          <div class="l13-star" data-star="2" aria-label="Золотая звезда 3">${renderStarCoinSVG()}</div>
          <div class="l13-star" data-star="3" aria-label="Золотая звезда 4">${renderStarCoinSVG()}</div>
          <div class="l13-star" data-star="4" aria-label="Золотая звезда 5">${renderStarCoinSVG()}</div>
        </div>
      </div>
    `;

    const sceneEl = container.querySelector('#l13-scene');
    const thermoBtn = container.querySelector('#l13-thermo');
    const mercuryEl = container.querySelector('#l13-mercury');
    const tempPill = container.querySelector('#l13-temp-pill');
    const ratingBtn = container.querySelector('#l13-rating');
    const icicleBtn = container.querySelector('#l13-icicle');
    const logsBtn = container.querySelector('#l13-logs');
    const fireplaceZone = container.querySelector('#l13-fireplace');
    const zones = Array.from(container.querySelectorAll('.l13-zone'));
    const starEls = Array.from(container.querySelectorAll('.l13-star'));

    const MESSAGES = {
      window: 'Окно утеплено! Бархатные шторы на месте ✨',
      fireplace: 'В камине вспыхнул живой огонь! 🔥',
      floor: 'Мягкий ковёр и тапочки готовы! 🧶',
      wall: 'Гирлянда и венок на стене! 🎄',
      hero: 'Тёплый свитер и какао! ☕',
    };

    let upgradedCount = 0;
    let temp = -20;
    let winTimer = null;
    const upgradedZones = new Set();
    const draggables = [];

    const bounce = (el) => {
      el.classList.remove('is-prop-hop');
      void el.offsetWidth;
      el.classList.add('is-prop-hop');
    };

    // 4 Easter Eggs
    const onThermoClick = () => {
      bounce(thermoBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = thermoBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 10, temp < 0 ? 'Зуб на зуб не попадает!' : 'Вот это уже совсем другое дело!');
    };

    const onIcicleClick = () => {
      if (icicleBtn.classList.contains('is-melted')) return;
      bounce(icicleBtn);
      ctx.sfx?.tick?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(icicleBtn, { type: 'snow', count: 6, spread: 34 });
      const r = icicleBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 10, 'Сосулька дома — сомнительный декор');
    };

    const onRatingClick = () => {
      bounce(ratingBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(ratingBtn, { type: 'star', count: 6, spread: 34 });
      const r = ratingBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 10, 'Рейтинг уюта растёт на глазах');
    };

    const onLogsClick = () => {
      bounce(logsBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const fpLit = upgradedZones.has(fireplaceZone);
      const r = logsBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.top, fpLit ? 'Трещат как в кино 🔥' : 'Дрова наготове!');
    };

    thermoBtn.addEventListener('click', onThermoClick);
    icicleBtn.addEventListener('click', onIcicleClick);
    ratingBtn.addEventListener('click', onRatingClick);
    logsBtn.addEventListener('click', onLogsClick);

    const getColdZones = () => zones.filter((z) => !upgradedZones.has(z));
    const clearHover = () => zones.forEach((z) => z.classList.remove('is-hover'));

    starEls.forEach((starEl) => {
      const drag = makeDraggable(starEl, {
        targets: () => getColdZones(),
        snapBack: true,
        onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
        onMove({ hitTarget }) {
          clearHover();
          if (hitTarget) hitTarget.classList.add('is-hover');
        },
        onEnd({ hitTarget }) {
          clearHover();
          if (!hitTarget || upgradedZones.has(hitTarget)) return false;

          upgradedZones.add(hitTarget);
          hitTarget.classList.add('is-warm');
          starEl.classList.add('is-used');
          drag.setDisabled(true);

          upgradedCount += 1;
          temp += 9;
          const warmth = upgradedCount / 5;
          sceneEl.style.setProperty('--warmth', String(warmth));

          const sign = temp > 0 ? '+' : '';
          tempPill.textContent = `🌡️ ${sign}${temp}°C`;
          thermoBtn.classList.toggle('is-cozy', temp >= 0);
          mercuryEl.style.width = `${Math.round(12 + warmth * 88)}%`;

          ratingBtn.textContent = upgradedCount >= 5 ? 'Люкс 6★' : `Избушка ${upgradedCount}★`;
          if (upgradedCount >= 3) {
            icicleBtn.classList.add('is-melted');
          }

          ctx.sfx?.merge?.();
          ctx.haptic.impact('medium');
          ctx.particles?.spawnFromElement?.(hitTarget, {
            type: 'star',
            count: 10,
            colors: ['#ffe98a', '#ffaa44', '#ffffff'],
            spread: 56,
          });

          const key = hitTarget.dataset.upgrade;
          const r = hitTarget.getBoundingClientRect();
          ctx.showBubble?.(r.left + r.width / 2, r.top, MESSAGES[key] || '+9°C уюта!');

          if (upgradedCount >= 5) {
            sceneEl.classList.add('is-cozy-max');
            winTimer = setTimeout(() => {
              ctx.completeLevel();
            }, 720);
          }
          return true;
        },
      });
      draggables.push(drag);
    });

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      thermoBtn.removeEventListener('click', onThermoClick);
      icicleBtn.removeEventListener('click', onIcicleClick);
      ratingBtn.removeEventListener('click', onRatingClick);
      logsBtn.removeEventListener('click', onLogsClick);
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

export default level13;
