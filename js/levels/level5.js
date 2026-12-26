import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const GOLD_SPAN = 22;
const BORING_LABELS = [
  'Уборка',
  'Ранний подъём',
  'Мыть посуду',
  'Срочные дела',
  'Читать инструкции',
  'Гладить бельё',
  'Спать сидя',
];
const BORING_COLORS = [
  '#22386b',
  '#1b2d57',
  '#273f78',
  '#1e3261',
  '#233a70',
  '#1b2d57',
  '#263d73',
];

const SPIN_REACTIONS = [
  'Уборка?! Кажется, колесо подкручено...',
  'Опять мыть посуду? Это точно скам-аукцион',
  'С кнопкой ловить нечего. А стрелка вообще прикручена?',
];

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSector(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

function buildWheelSVG() {
  const cx = 150;
  const cy = 150;
  const r = 142;
  const boringSpan = (360 - GOLD_SPAN) / BORING_LABELS.length;
  const goldStart = -GOLD_SPAN / 2;
  const goldEnd = GOLD_SPAN / 2;

  let sectorsMarkup = `
    <g id="l5-gold-target">
      <path d="${describeSector(cx, cy, r, goldStart, goldEnd)}" fill="url(#l5GoldGrad)" stroke="#fff4bf" stroke-width="1.8"/>
      <text x="150" y="76" text-anchor="middle" fill="#2b1600" font-size="7.3" font-weight="900" font-family="sans-serif" transform="rotate(-90 150 76)">Вкусняшки, кино и чилл</text>
    </g>
  `;

  let current = goldEnd;
  BORING_LABELS.forEach((label, idx) => {
    const start = current;
    const end = current + boringSpan;
    const mid = (start + end) / 2;
    const textPos = polarToCartesian(cx, cy, 94, mid);
    const rotateDeg = mid - 90;

    sectorsMarkup += `
      <path d="${describeSector(cx, cy, r, start, end)}" fill="${BORING_COLORS[idx]}" stroke="rgba(255,224,148,0.22)" stroke-width="1.2"/>
      <text x="${textPos.x.toFixed(1)}" y="${textPos.y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#cfdcf7" font-size="9.5" font-weight="700" font-family="sans-serif" transform="rotate(${rotateDeg.toFixed(1)} ${textPos.x.toFixed(1)} ${textPos.y.toFixed(1)})">${label}</text>
    `;
    current = end;
  });

  return `
    <svg class="l5-wheel-svg" viewBox="0 0 300 300" fill="none" aria-label="Колесо фортуны">
      <defs>
        <linearGradient id="l5GoldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff5b8"/>
          <stop offset="55%" stop-color="#f7be38"/>
          <stop offset="100%" stop-color="#d48917"/>
        </linearGradient>
      </defs>
      <circle cx="150" cy="150" r="146" fill="#0d1b3d" stroke="#ffd56b" stroke-width="4"/>
      ${sectorsMarkup}
      <circle cx="150" cy="150" r="22" fill="#132550" stroke="#ffd56b" stroke-width="3.5"/>
      <circle cx="150" cy="150" r="7" fill="#ffd56b"/>
    </svg>
  `;
}

function buildBulbsRing() {
  const count = 16;
  let html = '';
  for (let i = 0; i < count; i += 1) {
    const rad = ((i * (360 / count) - 90) * Math.PI) / 180;
    const x = 50 + 50 * Math.cos(rad);
    const y = 50 + 50 * Math.sin(rad);
    const delay = ((i % 4) * 0.28).toFixed(2);
    html += `<span class="l5-bulb" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;margin:-3.5px 0 0 -3.5px;animation-delay:${delay}s"></span>`;
  }
  return html;
}

const level5 = {
  id: 5,
  title: 'Новогоднее колесо фортуны',
  task: 'Выкрути идеальный план на праздники',
  hint: 'Честно тут не выиграть — это скам-колесо. Попробуй подвинуть саму стрелку',
  winText: 'Скам-колесо побеждено. План на январь утверждён официально',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l5-scene">
        <div class="l5-curtain l5-curtain--left" aria-hidden="true"></div>
        <div class="l5-curtain l5-curtain--right" aria-hidden="true"></div>

        <div class="lvl-bubble-slot">
          <div class="lvl-bubble" id="l5-bubble" aria-live="polite"></div>
        </div>

        <div class="l5-wheel-wrap">
          <div class="l5-wheel-stage">
            <div class="l5-bulbs-ring" aria-hidden="true">${buildBulbsRing()}</div>
            <div class="l5-wheel-rotator" id="l5-rotator">
              ${buildWheelSVG()}
            </div>
            <div class="l5-screw" id="l5-screw" aria-hidden="true"></div>
            <div class="l5-arrow" id="l5-arrow" aria-label="Красная стрелка-указатель">
              <svg viewBox="0 0 44 48" width="44" height="48" fill="none" aria-hidden="true">
                <path d="M22 44 L6 12 Q22 4 38 12 Z" fill="#f04255" stroke="#ffe5e8" stroke-width="2.2" stroke-linejoin="round"/>
                <circle cx="22" cy="14" r="4.5" fill="#fff0a6"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="l5-podium">
          <button type="button" class="btn btn--primary l5-spin-btn" id="l5-spin-btn">КРУТИТЬ!</button>
        </div>
      </div>
    `;

    const bubbleEl = container.querySelector('#l5-bubble');
    const rotator = container.querySelector('#l5-rotator');
    const goldTarget = container.querySelector('#l5-gold-target');
    const arrowEl = container.querySelector('#l5-arrow');
    const screwEl = container.querySelector('#l5-screw');
    const spinBtn = container.querySelector('#l5-spin-btn');

    let currentAngle = -42;
    rotator.style.transform = `rotate(${currentAngle}deg)`;

    let spinning = false;
    let won = false;
    let spinCount = 0;
    let rafId = null;
    let bubbleTimer = null;
    let winTimer = null;

    const showBubble = (text) => {
      bubbleEl.textContent = text;
      bubbleEl.classList.add('is-visible');
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        bubbleEl.classList.remove('is-visible');
      }, 3200);
    };

    const onSpin = () => {
      if (spinning || won) return;
      spinning = true;
      spinBtn.disabled = true;
      ctx.sfx?.tap?.();
      ctx.haptic.impact('medium');

      spinCount += 1;
      const targetMod = spinCount % 2 === 1 ? -34 : -130;
      const startAngle = currentAngle;
      const baseTurns = Math.ceil(startAngle / 360) * 360 + 360 * 4;
      const endAngle = baseTurns + targetMod;
      const duration = 2700;
      const startTime = performance.now();
      let lastSectorTick = Math.floor(startAngle / 45);

      const animate = (now) => {
        if (won) return;
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        currentAngle = startAngle + (endAngle - startAngle) * eased;
        rotator.style.transform = `rotate(${currentAngle}deg)`;

        const sectorTick = Math.floor(currentAngle / 45);
        if (sectorTick !== lastSectorTick) {
          lastSectorTick = sectorTick;
          ctx.sfx?.tick?.();
          ctx.haptic.selection?.();
        }

        if (t < 1) {
          rafId = requestAnimationFrame(animate);
        } else {
          spinning = false;
          spinBtn.disabled = false;
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          const reaction = SPIN_REACTIONS[Math.min(spinCount - 1, SPIN_REACTIONS.length - 1)];
          showBubble(reaction);
        }
      };

      rafId = requestAnimationFrame(animate);
    };

    const arrowDrag = makeDraggable(arrowEl, {
      targets: [goldTarget],
      padding: -6,
      snapBack: false,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ distance }) {
        if (distance > 12) {
          screwEl.classList.add('is-visible');
        }
      },
      onEnd({ hitTarget, moved }) {
        if (won) return true;
        if (moved && hitTarget === goldTarget) {
          won = true;
          if (rafId) cancelAnimationFrame(rafId);
          spinning = false;
          spinBtn.disabled = true;
          arrowDrag.setDisabled(true);

          rotator.classList.add('is-jackpot');
          ctx.sfx?.merge?.();
          ctx.haptic.impact('medium');
          ctx.particles?.spawnFromElement?.(arrowEl, { type: 'star', count: 12, spread: 70 });
          showBubble('Джекпот! Вкусняшки, кино и чилл ✨');
          winTimer = setTimeout(() => {
            ctx.completeLevel();
          }, 620);
          return true;
        }
        return false;
      },
    });

    spinBtn.addEventListener('click', onSpin);

    cleanupFn = () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (bubbleTimer) clearTimeout(bubbleTimer);
      if (winTimer) clearTimeout(winTimer);
      spinBtn.removeEventListener('click', onSpin);
      arrowDrag.destroy();
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level5;
