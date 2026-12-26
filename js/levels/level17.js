let cleanupFn = null;

const ANOMALIES = {
  ring: {
    text: 'Пляжный круг? До лета ещё полгода!',
    fixedSvg: `<svg viewBox="0 0 46 46" width="44" height="44" fill="none">
      <defs>
        <radialGradient id="l17GoldBall" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#fff6bd"/>
          <stop offset="50%" stop-color="#f7be38"/>
          <stop offset="100%" stop-color="#b57414"/>
        </radialGradient>
      </defs>
      <rect x="19" y="5" width="8" height="5" rx="2" fill="#e5a530"/>
      <circle cx="23" cy="25" r="15" fill="url(#l17GoldBall)" stroke="#fff2ad" stroke-width="1.6"/>
      <circle cx="17" cy="20" r="3.5" fill="#fff" opacity="0.65"/>
    </svg>`,
  },
  palm: {
    text: 'Север слегка перегрелся',
    fixedSvg: `<svg viewBox="0 0 96 102" width="92" height="98" fill="none">
      <!-- Wooden window frame + curtains + snowy pine outside -->
      <rect x="6" y="6" width="84" height="90" rx="5" fill="#13294d" stroke="#7d4c2a" stroke-width="6"/>
      <circle cx="24" cy="24" r="2" fill="#fff"/><circle cx="72" cy="20" r="2.2" fill="#fff"/>
      <circle cx="52" cy="18" r="1.5" fill="#cdeaff"/><circle cx="34" cy="40" r="1.6" fill="#fff"/>
      <path d="M9 76 Q48 66 87 78 L87 93 L9 93 Z" fill="#e6f5ff"/>
      <!-- Snowy spruce tree -->
      <polygon points="48,22 30,52 66,52" fill="#1d8556"/>
      <polygon points="48,38 24,72 72,72" fill="#156b44"/>
      <path d="M48 22 L39 36 L44 34 L48 38 L52 34 L57 36 Z" fill="#ffffff"/>
      <rect x="44" y="72" width="8" height="10" fill="#6b4123"/>
      <!-- Mullions -->
      <rect x="46" y="6" width="4" height="90" fill="#7d4c2a"/>
      <rect x="6" y="50" width="84" height="4" fill="#7d4c2a"/>
      <!-- Side curtains -->
      <path d="M4 4 H24 Q18 50 10 96 H4 Z" fill="#9c253f" stroke="#631325" stroke-width="1.2"/>
      <path d="M92 4 H72 Q78 50 86 96 H92 Z" fill="#9c253f" stroke="#631325" stroke-width="1.2"/>
      <rect x="2" y="2" width="92" height="5" rx="2" fill="#d9a13b"/>
    </svg>`,
  },
  cactus: {
    text: 'Колючее какао — на любителя',
    fixedSvg: `<svg viewBox="0 0 94 86" width="90" height="82" fill="none">
      <!-- 2.5D wooden table with legs + steaming marshmallow cocoa -->
      <ellipse cx="47" cy="80" rx="38" ry="4.5" fill="rgba(0,0,0,0.36)"/>
      <rect x="16" y="48" width="7" height="30" rx="2" fill="#5e3318"/>
      <rect x="71" y="48" width="7" height="30" rx="2" fill="#5e3318"/>
      <rect x="24" y="48" width="6" height="24" rx="1.5" fill="#472410"/>
      <rect x="64" y="48" width="6" height="24" rx="1.5" fill="#472410"/>
      <polygon points="14,34 80,34 88,46 6,46" fill="#b36d3c" stroke="#dea272" stroke-width="1.3"/>
      <rect x="6" y="46" width="82" height="6" rx="2" fill="#78421e"/>
      <!-- Steaming cocoa mug with marshmallows & cinnamon -->
      <path d="M38 14 C36 9 40 7 38 3 M48 13 C46 8 50 6 48 2" stroke="#fff4d6" stroke-width="2" stroke-linecap="round"/>
      <path d="M58 24 C66 24 66 35 58 35" stroke="#d9384e" stroke-width="3.6" fill="none"/>
      <rect x="31" y="19" width="28" height="22" rx="5" fill="#d9384e" stroke="#ff9aa8" stroke-width="1.3"/>
      <ellipse cx="45" cy="20" rx="12" ry="3.5" fill="#5c3319"/>
      <circle cx="40" cy="20" r="3.4" fill="#fff"/><circle cx="47" cy="20" r="3.4" fill="#fff"/>
      <line x1="51" y1="20" x2="57" y2="11" stroke="#9c5a2d" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
  },
  calendar: {
    text: 'Хорошая попытка продлить старый год!',
    fixedSvg: `<strong>31</strong><small>ДЕКАБРЯ</small>`,
  },
  cat: {
    text: 'Слишком модный для зимней спячки',
    fixedSvg: `<svg viewBox="0 0 106 72" width="102" height="68" fill="none">
      <!-- Plush round pet bed + peacefully sleeping ginger cat -->
      <ellipse cx="53" cy="61" rx="46" ry="9" fill="rgba(0,0,0,0.38)"/>
      <ellipse cx="53" cy="48" rx="46" ry="18" fill="#4f366e" stroke="#9879c4" stroke-width="2"/>
      <ellipse cx="53" cy="46" rx="35" ry="12" fill="#37224f"/>
      <!-- Ginger cat curled up -->
      <ellipse cx="52" cy="41" rx="25" ry="14" fill="#f5b362" stroke="#d48935" stroke-width="1.4"/>
      <path d="M68 48 C78 48 80 38 72 35" stroke="#e59a45" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <circle cx="44" cy="34" r="13" fill="#f7be74"/>
      <polygon points="34,27 32,14 43,22" fill="#f5b362"/>
      <polygon points="52,27 56,14 45,22" fill="#f5b362"/>
      <polygon points="35,25 34,18 41,23" fill="#ffc4c4"/>
      <polygon points="51,25 54,18 47,23" fill="#ffc4c4"/>
      <path d="M36 34 Q39 37 42 34 M46 34 Q49 37 52 34" stroke="#2a2220" stroke-width="2" stroke-linecap="round" fill="none"/>
      <polygon points="43,37 45,37 44,39" fill="#e06c75"/>
      <text x="68" y="21" fill="#ffe98a" font-size="13" font-weight="900">zZz</text>
    </svg>`,
  },
};

const level17 = {
  id: 17,
  title: 'Сбой в новогодней матрице',
  task: 'Найди 5 странностей, которые точно не из Нового года!',
  hint: 'Присмотрись к ёлке, окну, кружке, календарю на стене и коту — 5 вещей точно не отсюда',
  winText: 'Матрица починена! Теперь календарь снова показывает 31 декабря',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l17-scene">
        <!-- 2.5D Living room backdrop: wall 0-56%, plinth 56%, parquet 56-100%, fringed rug 62-92% -->
        <div class="l17-room-bg" aria-hidden="true">
          <div class="l17-wall"></div>
          <div class="l17-plinth"></div>
          <div class="l17-floor">
            <div class="l17-rug"></div>
          </div>
        </div>

        <!-- Easter Egg 3: Ceiling garland -->
        <button type="button" class="prop-btn l17-garland-btn" id="l17-garland" aria-label="Настенная гирлянда">
          <svg viewBox="0 0 340 26" width="100%" height="24" fill="none" aria-hidden="true">
            <path d="M4 6 Q88 24 170 10 T336 8" stroke="#ffd56b" stroke-width="1.8" opacity="0.75"/>
            <circle cx="48" cy="14" r="4" fill="#ff6b81"/><circle cx="110" cy="16" r="4" fill="#ffe98a"/>
            <circle cx="172" cy="10" r="4" fill="#70e4ff"/><circle cx="236" cy="14" r="4" fill="#7cff9b"/>
            <circle cx="296" cy="12" r="4" fill="#ff6b81"/>
          </svg>
        </button>

        <!-- Counter with 5 progress dots -->
        <div class="l17-topbar">
          <span class="l17-counter" id="l17-counter">Странностей найдено: 0 / 5</span>
          <div class="l17-dots" id="l17-dots" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>

        <div class="l17-room">
          <!-- Anomaly 2: Wooden window with curtains & tropical palm in snow (left wall 20-46%, NO card/text!) -->
          <button type="button" class="l17-anomaly l17-window" id="l17-palm" data-anomaly="palm" aria-label="Пальма за зимним окном">
            <span class="l17-anom-body">
              <svg viewBox="0 0 96 102" width="92" height="98" fill="none" aria-hidden="true">
                <rect x="6" y="6" width="84" height="90" rx="5" fill="#13294d" stroke="#7d4c2a" stroke-width="6"/>
                <circle cx="26" cy="22" r="1.8" fill="#fff"/><circle cx="70" cy="24" r="2" fill="#fff"/>
                <circle cx="38" cy="36" r="1.4" fill="#cdeaff"/>
                <path d="M9 76 Q48 66 87 78 L87 93 L9 93 Z" fill="#e6f5ff"/>
                <!-- Bright tropical palm sticking out of snow -->
                <path d="M48 84 Q53 58 46 38" stroke="#96613b" stroke-width="6.5" stroke-linecap="round"/>
                <path d="M46 38 Q28 28 20 40 M46 38 Q36 20 54 22 M46 38 Q66 26 76 38 M46 38 Q62 42 70 54 M46 38 Q30 44 24 54" stroke="#22c96c" stroke-width="4.5" stroke-linecap="round" fill="none"/>
                <circle cx="42" cy="43" r="3.6" fill="#5e3a1f"/><circle cx="50" cy="43" r="3.6" fill="#5e3a1f"/>
                <!-- Mullions -->
                <rect x="46" y="6" width="4" height="90" fill="#7d4c2a"/>
                <rect x="6" y="50" width="84" height="4" fill="#7d4c2a"/>
                <!-- Side curtains -->
                <path d="M4 4 H24 Q18 50 10 96 H4 Z" fill="#9c253f" stroke="#631325" stroke-width="1.2"/>
                <path d="M92 4 H72 Q78 50 86 96 H92 Z" fill="#9c253f" stroke="#631325" stroke-width="1.2"/>
                <rect x="2" y="2" width="92" height="5" rx="2" fill="#d9a13b"/>
              </svg>
            </span>
          </button>

          <!-- Anomaly 4: Wall tear-off calendar "32 ДЕКАБРЯ" on brass nail (right wall 22-44%) -->
          <button type="button" class="l17-anomaly l17-calendar" id="l17-calendar" data-anomaly="calendar" aria-label="Календарь 32 декабря">
            <span class="l17-cal-nail" aria-hidden="true"></span>
            <span class="l17-cal-head" aria-hidden="true"></span>
            <span class="l17-anom-body"><strong>32</strong><small>ДЕКАБРЯ</small></span>
          </button>

          <!-- Tall Lush Center Tree (top 24-66%, grounded on floor) -->
          <div class="l17-tree-box">
            <button type="button" class="prop-btn l17-star-btn" id="l17-star" aria-label="Звезда на ёлке">
              <svg viewBox="0 0 36 36" width="32" height="32" fill="none" aria-hidden="true">
                <polygon points="18,3 22.5,12.5 33,14 25.3,21.2 27.2,31.5 18,26.5 8.8,31.5 10.7,21.2 3,14 13.5,12.5" fill="#ffd859" stroke="#fff6c7" stroke-width="1.5"/>
              </svg>
            </button>
            <svg class="l17-tree-svg" viewBox="0 0 156 210" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="l17Tree1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#2ca36d"/>
                  <stop offset="100%" stop-color="#176644"/>
                </linearGradient>
                <linearGradient id="l17Tree2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#228a5a"/>
                  <stop offset="100%" stop-color="#115235"/>
                </linearGradient>
              </defs>
              <ellipse cx="78" cy="200" rx="56" ry="7" fill="rgba(0,0,0,0.4)"/>
              <rect x="68" y="170" width="20" height="28" rx="3" fill="#6f4324" stroke="#4d2c15" stroke-width="1.4"/>
              <polygon points="78,14 40,74 116,74" fill="url(#l17Tree1)"/>
              <polygon points="78,48 26,118 130,118" fill="url(#l17Tree2)"/>
              <polygon points="78,84 14,158 142,158" fill="url(#l17Tree1)"/>
              <polygon points="78,116 8,180 148,180" fill="url(#l17Tree2)"/>
              <!-- Warm garland & ornaments -->
              <path d="M46 66 Q78 80 110 66 M30 110 Q78 128 126 110 M18 152 Q78 170 138 152" stroke="#ffd56b" stroke-width="2" opacity="0.65" fill="none"/>
              <circle cx="62" cy="58" r="5" fill="#ffd56b"/>
              <circle cx="96" cy="70" r="4.5" fill="#ff6b81"/>
              <circle cx="52" cy="146" r="5.5" fill="#6ee2ff"/>
              <circle cx="106" cy="150" r="5.5" fill="#ffd56b"/>
              <circle cx="80" cy="166" r="5" fill="#ff6b81"/>
            </svg>

            <!-- Anomaly 1: Pink inflatable beach swim ring on branch (hitbox >= 52x52) -->
            <button type="button" class="l17-anomaly l17-ring" id="l17-ring" data-anomaly="ring" aria-label="Пляжный надувной круг на ёлке">
              <span class="l17-anom-body">
                <svg viewBox="0 0 46 46" width="44" height="44" fill="none" aria-hidden="true">
                  <circle cx="23" cy="23" r="15" stroke="#ff5e9c" stroke-width="8.5"/>
                  <circle cx="23" cy="23" r="15" stroke="#ffffff" stroke-width="8.5" stroke-dasharray="8 16"/>
                  <circle cx="23" cy="23" r="10.8" stroke="#c93670" stroke-width="1.2" opacity="0.6"/>
                </svg>
              </span>
            </button>

            <!-- Easter Egg 2: Wrapped gift under tree (pure SVG) -->
            <button type="button" class="prop-btn l17-gift-btn" id="l17-gift" aria-label="Подарок под ёлкой">
              <svg viewBox="0 0 42 40" width="38" height="36" fill="none" aria-hidden="true">
                <ellipse cx="21" cy="36" rx="16" ry="3.2" fill="rgba(0,0,0,0.38)"/>
                <rect x="7" y="14" width="28" height="21" rx="3" fill="#d9384e" stroke="#ff96a6" stroke-width="1.2"/>
                <rect x="5" y="10" width="32" height="6" rx="2" fill="#e84a5f"/>
                <rect x="18" y="10" width="6" height="25" fill="#ffd56b"/>
                <path d="M21 10 C15 3 10 8 17 10 M21 10 C27 3 32 8 25 10" stroke="#ffd56b" stroke-width="2.4" fill="none"/>
              </svg>
            </button>
          </div>

          <!-- Anomaly 3: 2.5D Wooden table on legs with cactus-in-cocoa mug (bottom-left 66-94%, NO card/text!) -->
          <button type="button" class="l17-anomaly l17-cactus" id="l17-cactus" data-anomaly="cactus" aria-label="Кактус в кружке какао на столике">
            <span class="l17-anom-body">
              <svg viewBox="0 0 94 86" width="90" height="82" fill="none" aria-hidden="true">
                <ellipse cx="47" cy="80" rx="38" ry="4.5" fill="rgba(0,0,0,0.36)"/>
                <rect x="16" y="48" width="7" height="30" rx="2" fill="#5e3318"/>
                <rect x="71" y="48" width="7" height="30" rx="2" fill="#5e3318"/>
                <rect x="24" y="48" width="6" height="24" rx="1.5" fill="#472410"/>
                <rect x="64" y="48" width="6" height="24" rx="1.5" fill="#472410"/>
                <polygon points="14,34 80,34 88,46 6,46" fill="#b36d3c" stroke="#dea272" stroke-width="1.3"/>
                <rect x="6" y="46" width="82" height="6" rx="2" fill="#78421e"/>
                <!-- Green cactus sticking out of red cocoa mug -->
                <rect x="39" y="2" width="11" height="21" rx="5.5" fill="#22c96c" stroke="#117a3f" stroke-width="1.4"/>
                <path d="M39 12 H33 V8 M50 10 H56 V6" stroke="#22c96c" stroke-width="4.2" stroke-linecap="round"/>
                <circle cx="43" cy="8" r="1" fill="#e9ffcf"/><circle cx="47" cy="14" r="1" fill="#e9ffcf"/>
                <path d="M58 24 C66 24 66 35 58 35" stroke="#d9384e" stroke-width="3.6" fill="none"/>
                <rect x="31" y="19" width="28" height="22" rx="5" fill="#d9384e" stroke="#ff9aa8" stroke-width="1.3"/>
              </svg>
            </span>
          </button>

          <!-- Anomaly 5: Plush round pet bed with sleeping ginger cat in sunglasses (bottom-right 68-94%, NO card/text!) -->
          <button type="button" class="l17-anomaly l17-cat" id="l17-cat" data-anomaly="cat" aria-label="Спящий кот в солнечных очках">
            <span class="l17-anom-body">
              <svg viewBox="0 0 106 72" width="102" height="68" fill="none" aria-hidden="true">
                <ellipse cx="53" cy="61" rx="46" ry="9" fill="rgba(0,0,0,0.38)"/>
                <ellipse cx="53" cy="48" rx="46" ry="18" fill="#4f366e" stroke="#9879c4" stroke-width="2"/>
                <ellipse cx="53" cy="46" rx="35" ry="12" fill="#37224f"/>
                <!-- Curled ginger cat -->
                <ellipse cx="52" cy="41" rx="25" ry="14" fill="#f5b362" stroke="#d48935" stroke-width="1.4"/>
                <path d="M68 48 C78 48 80 38 72 35" stroke="#e59a45" stroke-width="5.5" stroke-linecap="round" fill="none"/>
                <circle cx="44" cy="34" r="13" fill="#f7be74"/>
                <polygon points="34,27 32,14 43,22" fill="#f5b362"/>
                <polygon points="52,27 56,14 45,22" fill="#f5b362"/>
                <polygon points="35,25 34,18 41,23" fill="#ffc4c4"/>
                <polygon points="51,25 54,18 47,23" fill="#ffc4c4"/>
                <!-- Dark sunglasses with crisp white glint -->
                <rect x="31" y="29" width="12" height="8" rx="2.2" fill="#111621" stroke="#ffe98a" stroke-width="1.2"/>
                <rect x="45" y="29" width="12" height="8" rx="2.2" fill="#111621" stroke="#ffe98a" stroke-width="1.2"/>
                <line x1="43" y1="32.5" x2="45" y2="32.5" stroke="#ffe98a" stroke-width="1.6"/>
                <line x1="33" y1="31" x2="38" y2="35" stroke="#ffffff" stroke-width="1.4" opacity="0.75"/>
                <line x1="47" y1="31" x2="52" y2="35" stroke="#ffffff" stroke-width="1.4" opacity="0.75"/>
              </svg>
            </span>
          </button>
        </div>
      </div>
    `;

    const counterEl = container.querySelector('#l17-counter');
    const dots = Array.from(container.querySelectorAll('#l17-dots span'));
    const starBtn = container.querySelector('#l17-star');
    const giftBtn = container.querySelector('#l17-gift');
    const garlandBtn = container.querySelector('#l17-garland');
    const anomalyBtns = Array.from(container.querySelectorAll('.l17-anomaly'));
    const found = new Set();
    let winTimer = null;

    const bounce = (el) => {
      el.classList.remove('is-prop-hop');
      void el.offsetWidth;
      el.classList.add('is-prop-hop');
    };

    // 3 Normal Easter Eggs (no penalty!)
    const onStarClick = () => {
      bounce(starBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(starBtn, { type: 'star', count: 7, spread: 36 });
      const r = starBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Звезда в норме, сбоев нет');
    };

    const onGiftClick = () => {
      bounce(giftBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = giftBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Внутри точно не пляжные шлёпанцы');
    };

    const onGarlandClick = () => {
      garlandBtn.classList.toggle('is-fast-blink');
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(garlandBtn, { type: 'sparkle', count: 8, spread: 48 });
      const r = garlandBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 10, 'Гирлянда прошла проверку матрицы');
    };

    starBtn.addEventListener('click', onStarClick);
    giftBtn.addEventListener('click', onGiftClick);
    garlandBtn.addEventListener('click', onGarlandClick);

    const listeners = anomalyBtns.map((btn) => {
      const handler = () => {
        const key = btn.dataset.anomaly;
        if (!key) return;
        const r = btn.getBoundingClientRect();

        if (found.has(key)) {
          ctx.sfx?.tap?.();
          ctx.showBubble?.(r.left + r.width / 2, r.top, 'Уже починено ✓');
          return;
        }

        found.add(key);
        const info = ANOMALIES[key];
        btn.classList.add('is-glitch');
        setTimeout(() => {
          btn.classList.remove('is-glitch');
          btn.classList.add('is-fixed');
          const body = btn.querySelector('.l17-anom-body');
          if (body) body.innerHTML = info.fixedSvg;
        }, 120);

        const idx = found.size - 1;
        if (dots[idx]) dots[idx].classList.add('is-done');
        counterEl.textContent = `Странностей найдено: ${found.size} / 5`;

        ctx.sfx?.merge?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(btn, { type: 'star', count: 9, spread: 50 });
        ctx.showBubble?.(r.left + r.width / 2, r.top, info.text);

        if (found.size >= 5) {
          winTimer = setTimeout(() => {
            ctx.completeLevel();
          }, 760);
        }
      };
      btn.addEventListener('click', handler);
      return { btn, handler };
    });

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      starBtn.removeEventListener('click', onStarClick);
      giftBtn.removeEventListener('click', onGiftClick);
      garlandBtn.removeEventListener('click', onGarlandClick);
      listeners.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level17;
