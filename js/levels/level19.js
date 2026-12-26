import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const level19 = {
  id: 19,
  title: 'Заряди настроение на 100%',
  task: 'Заряди батарейку новогоднего настроения до 100%!',
  hint: 'Три заряда лежат прямо на столе, а четвёртый спрятан в тайнике за картиной на стене',
  winText: 'Батарейка настроения на 100%! Остался последний шаг — запустить куранты!',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l19-scene" id="l19-scene">
        <!-- 2.5D Room backdrop: warm wallpaper, wooden plinth, wooden table with festive runner -->
        <div class="l19-room-bg" aria-hidden="true">
          <div class="l19-wall-bg"></div>
          <div class="l19-plinth"></div>
          <div class="l19-table-bg">
            <div class="l19-table-runner"></div>
          </div>
        </div>

        <!-- Easter Egg 3: Top glowing wall garland -->
        <button type="button" class="prop-btn l19-garland-btn" id="l19-garland" aria-label="Настенная гирлянда">
          <svg viewBox="0 0 340 28" width="100%" height="26" fill="none" aria-hidden="true">
            <path d="M4 6 Q88 26 170 10 T336 10" stroke="#ffd56b" stroke-width="2" opacity="0.7"/>
            <circle cx="46" cy="15" r="4.5" fill="#ff6b81"/>
            <circle cx="108" cy="17" r="4.5" fill="#ffe98a"/>
            <circle cx="170" cy="11" r="4.5" fill="#70e4ff"/>
            <circle cx="232" cy="16" r="4.5" fill="#7cff9b"/>
            <circle cx="294" cy="13" r="4.5" fill="#ffaa5a"/>
          </svg>
        </button>

        <div class="l19-wall">
          <div class="l19-wall-top-row">
            <!-- Easter Egg 1: Taped instruction note next to battery -->
            <button type="button" class="prop-btn l19-note-btn" id="l19-note" aria-label="Записка на скотче">
              <span class="l19-note-tape" aria-hidden="true"></span>
              <span>📝 Вайб-<br>инструкция</span>
            </button>

            <!-- Secret 4th charge hidden behind carved gilded painting -->
            <div class="l19-stash-area">
              <div class="l19-secret-charge" id="l19-secret" aria-label="Тайная заначка с кокосом">
                <svg viewBox="0 0 68 38" width="60" height="34" fill="none" aria-hidden="true">
                  <polygon points="3,10 13,14 13,24 3,28 7,19" fill="#2c89ba"/>
                  <polygon points="65,10 55,14 55,24 65,28 61,19" fill="#2c89ba"/>
                  <rect x="12" y="7" width="44" height="24" rx="6" fill="#63ccf5" stroke="#dff7ff" stroke-width="1.8"/>
                  <!-- Golden gift ribbon around syrok -->
                  <rect x="31" y="7" width="6" height="24" fill="#ffd56b"/>
                  <circle cx="31" cy="6" r="3" fill="#ffe98a"/><circle cx="37" cy="6" r="3" fill="#ffe98a"/>
                </svg>
                <small>Заначка!</small>
              </div>

              <!-- Carved gilded frame painting (winter cottage landscape) -->
              <div class="l19-painting" id="l19-painting" aria-label="Картина в золотой раме">
                <svg viewBox="0 0 92 68" width="88" height="64" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="88" height="64" rx="6" fill="#17336b" stroke="#e5a530" stroke-width="5"/>
                  <circle cx="70" cy="18" r="7" fill="#ffe98a"/>
                  <polygon points="10,56 32,26 52,56" fill="#295296"/>
                  <rect x="46" y="36" width="24" height="20" fill="#7d4a2b"/>
                  <polygon points="42,38 58,24 74,38" fill="#d9384e"/>
                  <rect x="54" y="43" width="8" height="8" fill="#ffe98a"/>
                  <path d="M4 56 H88 V64 H4 Z" fill="#e6f4ff"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Giant Glass Cylindrical Mood Battery -->
          <div class="l19-battery-wrap">
            <div class="l19-battery-label" id="l19-battery-label">Новогоднее настроение: 0%</div>
            <div class="l19-battery" id="l19-battery" data-stage="0" aria-label="Стеклянная батарейка настроения">
              <div class="l19-bat-terminal l19-bat-terminal--l" aria-hidden="true"></div>
              <div class="l19-bat-body">
                <div class="l19-bat-fill" id="l19-bat-fill" style="width:0%">
                  <span class="l19-bat-bubbles" aria-hidden="true"></span>
                </div>
                <div class="l19-bat-segments" aria-hidden="true">
                  <span></span><span></span><span></span><span></span>
                </div>
                <div class="l19-bat-glass-glint" aria-hidden="true"></div>
                <span class="l19-bat-pct" id="l19-bat-pct">0%</span>
              </div>
              <div class="l19-bat-cap" aria-hidden="true"></div>
            </div>
          </div>
        </div>

        <!-- Festive Wooden Table with 3 textured charges + Easter Egg 2 (mini nutcracker/tree) -->
        <div class="l19-table">
          <!-- 1. Ripe tangerine SVG -->
          <div class="l19-charge" id="l19-tangerine" data-label="Запах Нового года +25%!" data-color="orange" aria-label="Спелая мандаринка">
            <svg viewBox="0 0 54 54" width="46" height="46" fill="none" aria-hidden="true">
              <ellipse cx="27" cy="49" rx="16" ry="4" fill="rgba(0,0,0,0.34)"/>
              <circle cx="27" cy="30" r="18" fill="#ff8a1f"/>
              <circle cx="21" cy="24" r="5" fill="#ffc478" opacity="0.55"/>
              <circle cx="33" cy="35" r="1.3" fill="#c95a00" opacity="0.55"/>
              <circle cx="22" cy="37" r="1.3" fill="#c95a00" opacity="0.55"/>
              <path d="M27 12 C27 7 35 6 39 9 C36 13 31 14 27 12 Z" fill="#2ea860"/>
            </svg>
            <small>Мандарин</small>
          </div>

          <!-- 2. Lit sparkler SVG with flickering sparks -->
          <div class="l19-charge" id="l19-sparkler" data-label="Искры и магия +25%!" data-color="gold" aria-label="Бенгальский огонёк">
            <svg viewBox="0 0 54 54" width="46" height="46" fill="none" aria-hidden="true">
              <ellipse cx="27" cy="49" rx="14" ry="3.5" fill="rgba(0,0,0,0.3)"/>
              <line x1="12" y1="44" x2="36" y2="18" stroke="#cfd8e6" stroke-width="3" stroke-linecap="round"/>
              <line x1="22" y1="33" x2="36" y2="18" stroke="#7d8da8" stroke-width="5" stroke-linecap="round"/>
              <g class="l19-sparkler-tip">
                <circle cx="37" cy="17" r="6" fill="#fff7cc"/>
                <path d="M37 4 V30 M24 17 H50 M28 8 L46 26 M46 8 L28 26" stroke="#ffe066" stroke-width="2" stroke-linecap="round"/>
              </g>
            </svg>
            <small>Огонёк</small>
          </div>

          <!-- 3. Vinyl record in sleeve SVG -->
          <div class="l19-charge" id="l19-music" data-label="Праздничный плейлист +25%!" data-color="violet" aria-label="Виниловая пластинка">
            <svg viewBox="0 0 58 54" width="48" height="46" fill="none" aria-hidden="true">
              <ellipse cx="29" cy="49" rx="18" ry="3.5" fill="rgba(0,0,0,0.34)"/>
              <circle cx="35" cy="27" r="17" fill="#181c26" stroke="#47556e" stroke-width="1.5"/>
              <circle cx="35" cy="27" r="11" stroke="#303b52" stroke-width="1.2"/>
              <circle cx="35" cy="27" r="5" fill="#ff6b81"/>
              <rect x="6" y="10" width="28" height="34" rx="4" fill="#7c4dff" stroke="#cfb8ff" stroke-width="1.5"/>
              <text x="20" y="32" text-anchor="middle" fill="#ffe98a" font-size="16" font-weight="900">♪</text>
            </svg>
            <small>Музыка</small>
          </div>

          <!-- Easter Egg 2: Wooden toy nutcracker / guard on table edge -->
          <button type="button" class="prop-btn l19-nutcracker-btn" id="l19-nutcracker" aria-label="Игрушечный щелкунчик">
            <svg viewBox="0 0 36 52" width="32" height="46" fill="none" aria-hidden="true">
              <ellipse cx="18" cy="48" rx="11" ry="3" fill="rgba(0,0,0,0.34)"/>
              <rect x="11" y="4" width="14" height="12" rx="2" fill="#1c2230" stroke="#ffd56b" stroke-width="1.2"/>
              <circle cx="18" cy="21" r="6.5" fill="#ffe1c4"/>
              <rect x="11" y="27" width="14" height="14" rx="3" fill="#d9384e" stroke="#ffd56b" stroke-width="1.2"/>
              <rect x="13" y="41" width="4" height="6" fill="#232c3d"/><rect x="19" y="41" width="4" height="6" fill="#232c3d"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    const batteryEl = container.querySelector('#l19-battery');
    const batteryLabel = container.querySelector('#l19-battery-label');
    const batFill = container.querySelector('#l19-bat-fill');
    const batPct = container.querySelector('#l19-bat-pct');
    const paintingEl = container.querySelector('#l19-painting');
    const secretEl = container.querySelector('#l19-secret');
    const noteBtn = container.querySelector('#l19-note');
    const nutcrackerBtn = container.querySelector('#l19-nutcracker');
    const garlandBtn = container.querySelector('#l19-garland');
    const visibleCharges = Array.from(container.querySelectorAll('.l19-charge'));

    let charge = 0;
    let stage = 0;
    let paintingMoved = false;
    let won = false;
    let winTimer = null;
    const draggables = [];

    const bounce = (el) => {
      el.classList.remove('is-prop-hop');
      void el.offsetWidth;
      el.classList.add('is-prop-hop');
    };

    // 3 Easter Eggs
    const onNoteClick = () => {
      bounce(noteBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = noteBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.bottom + 10, 'Инструкция: заряжать только отборным вайбом');
    };

    const onNutcrackerClick = () => {
      bounce(nutcrackerBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(nutcrackerBtn, { type: 'sparkle', count: 6, spread: 34 });
      const r = nutcrackerBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.top, 'Стоит на страже праздника');
    };

    const onGarlandClick = () => {
      garlandBtn.classList.toggle('is-fast-blink');
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(garlandBtn, { type: 'sparkle', count: 8, spread: 48 });
      const r = garlandBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 10, 'Энергосберегающий режим отключён');
    };

    noteBtn.addEventListener('click', onNoteClick);
    nutcrackerBtn.addEventListener('click', onNutcrackerClick);
    garlandBtn.addEventListener('click', onGarlandClick);

    const COLOR_MAP = {
      orange: ['#ff8a1f', '#ffc478', '#ffe98a'],
      gold: ['#ffe98a', '#ffffff', '#ffaa44'],
      violet: ['#c49bff', '#70e4ff', '#ffe98a'],
      cyan: ['#70e4ff', '#ffe98a', '#ffffff'],
    };

    const addCharge = (msg, colorKey = 'gold') => {
      charge = Math.min(100, charge + 25);
      stage = Math.min(4, stage + 1);
      batteryEl.dataset.stage = String(stage);
      batFill.style.width = `${charge}%`;
      batPct.textContent = `${charge}%`;
      batteryLabel.textContent = `Новогоднее настроение: ${charge}%`;

      if (stage === 3 && !paintingMoved) {
        paintingEl.classList.add('is-hint-sway');
      }

      ctx.sfx?.snap?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(batteryEl, {
        type: charge >= 100 ? 'star' : 'sparkle',
        count: charge >= 100 ? 14 : 9,
        colors: COLOR_MAP[colorKey] || COLOR_MAP.gold,
        spread: 64,
      });

      const r = batteryEl.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, msg);

      if (charge >= 100 && !won) {
        won = true;
        batteryEl.classList.add('is-full');
        ctx.sfx?.merge?.();
        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 780);
      }
    };

    visibleCharges.forEach((el) => {
      const d = makeDraggable(el, {
        targets: [batteryEl],
        snapBack: true,
        onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
        onMove({ hitTarget }) { batteryEl.classList.toggle('is-hover', Boolean(hitTarget)); },
        onEnd({ hitTarget }) {
          batteryEl.classList.remove('is-hover');
          if (!hitTarget || won) return false;
          el.classList.add('is-used');
          d.setDisabled(true);
          addCharge(el.dataset.label || '+25%!', el.dataset.color || 'gold');
          return true;
        },
      });
      draggables.push(d);
    });

    const paintingDrag = makeDraggable(paintingEl, {
      snapBack: false,
      onStart() {
        paintingEl.classList.remove('is-hint-sway');
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ distance }) {
        if (!paintingMoved && distance >= 28) {
          paintingMoved = true;
          secretEl.classList.add('is-revealed');
          ctx.sfx?.snap?.();
          ctx.haptic.impact('medium');
          ctx.particles?.spawnFromElement?.(secretEl, { type: 'sparkle', count: 8, colors: ['#70e4ff', '#ffe98a'], spread: 42 });
        }
      },
    });
    draggables.push(paintingDrag);

    const secretDrag = makeDraggable(secretEl, {
      targets: [batteryEl],
      snapBack: true,
      onStart() {
        if (!paintingMoved) return;
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ hitTarget }) {
        if (!paintingMoved) return;
        batteryEl.classList.toggle('is-hover', Boolean(hitTarget));
      },
      onEnd({ hitTarget }) {
        batteryEl.classList.remove('is-hover');
        if (!paintingMoved || !hitTarget || won) return false;
        secretEl.classList.add('is-used');
        secretDrag.setDisabled(true);
        addCharge('Секретная заначка +25%! Заряд 100%!', 'cyan');
        return true;
      },
    });
    draggables.push(secretDrag);

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      noteBtn.removeEventListener('click', onNoteClick);
      nutcrackerBtn.removeEventListener('click', onNutcrackerClick);
      garlandBtn.removeEventListener('click', onGarlandClick);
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

export default level19;
