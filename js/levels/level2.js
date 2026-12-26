import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const TABLE_SYROKS = [
  { id: 'vanilla', body: '#f6d878', stripe: '#fff4c7', accent: '#c7932b', label: 'Ванильный — не то', empty: false },
  { id: 'caramel', body: '#d88b42', stripe: '#f7c88b', accent: '#7a4218', label: 'Со сгущёнкой', empty: false },
  { id: 'empty', body: '#7f8ea6', stripe: '#a7b5cc', accent: '#485469', label: 'Пустая обёртка, уже съели', empty: true },
  { id: 'strawberry', body: '#eb6c94', stripe: '#ffc2d6', accent: '#a32852', label: 'Клубничный', empty: false },
  { id: 'plain', body: '#d8e2f0', stripe: '#ffffff', accent: '#6f85a6', label: 'Просто творог', empty: false },
  { id: 'choco', body: '#6e4332', stripe: '#9c6852', accent: '#3b2016', label: 'Опять не кокос', empty: false },
];

function renderSyrokSVG({ body, stripe, accent, empty }, width = 104, height = 50) {
  if (empty) {
    return `
      <svg class="l2-syrok-svg" viewBox="0 0 120 58" width="${width}" height="${height}" fill="none" aria-hidden="true">
        <polygon points="6,18 22,24 22,38 8,44 13,31" fill="${accent}"/>
        <polygon points="114,17 98,24 98,38 112,43 107,30" fill="${accent}"/>
        <path d="M22 22 L48 16 L72 24 L98 18 L96 40 L68 35 L44 43 L22 38 Z" fill="${body}" stroke="${stripe}" stroke-width="2"/>
        <path d="M40 24 L58 34 M68 22 L82 35" stroke="${accent}" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
      </svg>
    `;
  }

  return `
    <svg class="l2-syrok-svg" viewBox="0 0 120 58" width="${width}" height="${height}" fill="none" aria-hidden="true">
      <polygon points="4,14 20,21 20,39 4,46 10,30" fill="${accent}"/>
      <polygon points="116,14 100,21 100,39 116,46 110,30" fill="${accent}"/>
      <rect x="18" y="12" width="84" height="36" rx="9" fill="${body}"/>
      <rect x="18" y="21" width="84" height="10" fill="${stripe}" opacity="0.55"/>
      <rect x="26" y="16" width="68" height="4" rx="2" fill="#ffffff" opacity="0.45"/>
      <circle cx="60" cy="30" r="8" fill="${accent}" opacity="0.28"/>
      <circle cx="60" cy="30" r="4" fill="${stripe}"/>
    </svg>
  `;
}

function renderCoconutSyrokSVG() {
  return `
    <svg viewBox="0 0 88 42" width="66" height="32" fill="none" aria-hidden="true">
      <polygon points="3,10 15,15 15,27 3,32 8,21" fill="#2c89ba"/>
      <polygon points="85,10 73,15 73,27 85,32 80,21" fill="#2c89ba"/>
      <rect x="14" y="8" width="60" height="26" rx="7" fill="#63ccf5" stroke="#dff7ff" stroke-width="1.8"/>
      <rect x="14" y="15" width="60" height="7" fill="#c7f2ff" opacity="0.65"/>
      <circle cx="44" cy="21" r="6.5" fill="#ffffff"/>
      <circle cx="44" cy="21" r="3.6" fill="#5ec5f0"/>
      <circle cx="27" cy="14" r="1.4" fill="#fff"/>
      <circle cx="60" cy="27" r="1.5" fill="#fff"/>
    </svg>
  `;
}

const level2 = {
  id: 2,
  title: 'Найди сырок с кокосом',
  task: 'Найди тот самый сырок с кокосом!',
  hint: 'На столе точно пусто. Присмотрись к самому слову "кокосом" в задании — его можно сдвинуть',
  winText: 'Заначка с кокосом найдена. Теперь точно праздник',

  mount(container, ctx) {
    ctx.taskEl.innerHTML = `Найди тот самый сырок с <span class="l2-secret-wrap"><button type="button" class="l2-coconut-syrok" id="l2-secret-btn" aria-label="Сырок с кокосом">${renderCoconutSyrokSVG()}</button><span class="l2-drag-word" id="l2-drag-word">кокосом</span></span>!`;

    container.innerHTML = `
      <div class="l2-scene">
        <!-- TOP ~25%: Kitchen wall + fridge edge on left + bubble -->
        <div class="l2-wall-zone">
          <button type="button" class="prop-btn l2-fridge-edge" id="l2-fridge-note" aria-label="Стикер на холодильнике">
            <span class="l2-sticky-note">📝 Список<br>покупок</span>
          </button>

          <div class="l2-bubble-slot">
            <div class="l2-bubble" id="l2-bubble" aria-live="polite"></div>
          </div>
        </div>

        <!-- BOTTOM ~75%: Tabletop with wooden edge & even checkered tablecloth -->
        <div class="l2-table-surface">
          <div class="l2-table-edge" aria-hidden="true"></div>
          <div class="l2-tablecloth-pattern" aria-hidden="true"></div>

          <!-- Tangerine bowl sitting ON the top-right corner of the tablecloth -->
          <button type="button" class="prop-btn l2-tangerine-bowl" id="l2-tangerines" aria-label="Миска с мандаринами">
            <svg viewBox="0 0 68 44" width="60" height="38" fill="none" aria-hidden="true">
              <ellipse cx="34" cy="39" rx="22" ry="4" fill="rgba(0,0,0,0.32)"/>
              <circle cx="24" cy="20" r="10" fill="#ff8c24"/>
              <circle cx="42" cy="19" r="10.5" fill="#ff9e2c"/>
              <circle cx="33" cy="16" r="9.5" fill="#ff7c1a"/>
              <path d="M33 7 C35 3 40 4 41 7 C38 9 35 9 33 7 Z" fill="#35b368"/>
              <path d="M10 24 Q34 30 58 24 L52 37 Q34 42 16 37 Z" fill="#eef4ff" stroke="#b5c6e0" stroke-width="1.6"/>
            </svg>
          </button>

          <!-- Serving plate strictly inside the tablecloth area -->
          <div class="l2-plate">
            <div class="l2-table-grid" id="l2-grid">
              ${TABLE_SYROKS.map(
                (item) => `
                  <button type="button" class="l2-syrok-card" data-syrok-id="${item.id}" aria-label="Проверить сырок">
                    ${renderSyrokSVG(item)}
                  </button>
                `
              ).join('')}
            </div>
          </div>

          <!-- Sneaky cat paw peeking from right edge of the table every 5s -->
          <div class="l2-cat-paw" id="l2-cat-paw" aria-hidden="true">
            <svg viewBox="0 0 64 46" width="56" height="42" fill="none">
              <rect x="16" y="10" width="48" height="26" rx="13" fill="#f5b971" stroke="#c97a34" stroke-width="2"/>
              <ellipse cx="16" cy="23" rx="13" ry="12" fill="#f7c586" stroke="#c97a34" stroke-width="1.8"/>
              <circle cx="13" cy="17" r="3" fill="#ff9eb5"/>
              <circle cx="10" cy="23" r="3" fill="#ff9eb5"/>
              <circle cx="13" cy="29" r="3" fill="#ff9eb5"/>
              <ellipse cx="19" cy="23" rx="4.5" ry="5" fill="#ff9eb5"/>
            </svg>
          </div>
        </div>
      </div>
    `;

    const dragWordEl = ctx.taskEl.querySelector('#l2-drag-word');
    const secretBtn = ctx.taskEl.querySelector('#l2-secret-btn');
    const bubbleEl = container.querySelector('#l2-bubble');
    const fridgeNoteBtn = container.querySelector('#l2-fridge-note');
    const tangerinesBtn = container.querySelector('#l2-tangerines');
    const catPawEl = container.querySelector('#l2-cat-paw');
    const cards = Array.from(container.querySelectorAll('.l2-syrok-card'));

    let bubbleTimer = null;
    let pawInterval = null;
    let pawHideTimer = null;
    let revealed = false;

    const showBubble = (text) => {
      bubbleEl.textContent = text;
      bubbleEl.classList.add('is-visible');
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        bubbleEl.classList.remove('is-visible');
      }, 2400);
    };

    const peekPaw = () => {
      catPawEl.classList.add('is-peeking');
      pawHideTimer = setTimeout(() => {
        catPawEl.classList.remove('is-peeking');
      }, 1500);
    };
    pawInterval = setInterval(peekPaw, 5000);

    const onFridgeClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = fridgeNoteBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.bottom + 14, 'Купить: сырки (КОКОС!), пиццу, арбуз');
    };

    const onTangerinesClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = tangerinesBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.top, 'Это на стол, не отвлекайся!');
    };

    const cardListeners = cards.map((card) => {
      const item = TABLE_SYROKS.find((s) => s.id === card.dataset.syrokId);
      const handler = () => {
        if (!item) return;
        ctx.sfx?.tap?.();
        ctx.haptic.impact('light');
        card.classList.remove('is-wiggle');
        void card.offsetWidth;
        card.classList.add('is-wiggle', 'is-checked');
        showBubble(item.label);
      };
      card.addEventListener('click', handler);
      return { card, handler };
    });

    const wordDrag = makeDraggable(dragWordEl, {
      snapBack: false,
      threshold: 3,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ distance }) {
        if (!revealed && distance >= 20) {
          revealed = true;
          secretBtn.classList.add('is-revealed');
          ctx.sfx?.snap?.();
          ctx.haptic.impact('medium');
          ctx.particles?.spawnFromElement?.(secretBtn, { type: 'sparkle', count: 8, colors: ['#70e4ff', '#ffffff', '#ffe98a'], spread: 40 });
        }
      },
      onEnd({ distance }) {
        if (distance >= 20) {
          revealed = true;
          secretBtn.classList.add('is-revealed');
        }
        return true;
      },
    });

    const onSecretTap = () => {
      if (!revealed) return;
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(secretBtn, { type: 'star', count: 10, colors: ['#70e4ff', '#ffffff', '#ffe98a'], spread: 56 });
      ctx.completeLevel();
    };

    fridgeNoteBtn.addEventListener('click', onFridgeClick);
    tangerinesBtn.addEventListener('click', onTangerinesClick);
    secretBtn.addEventListener('click', onSecretTap);

    cleanupFn = () => {
      if (bubbleTimer) clearTimeout(bubbleTimer);
      if (pawInterval) clearInterval(pawInterval);
      if (pawHideTimer) clearTimeout(pawHideTimer);
      wordDrag.destroy();
      fridgeNoteBtn.removeEventListener('click', onFridgeClick);
      tangerinesBtn.removeEventListener('click', onTangerinesClick);
      secretBtn.removeEventListener('click', onSecretTap);
      cardListeners.forEach(({ card, handler }) => {
        card.removeEventListener('click', handler);
      });
      ctx.taskEl.textContent = '';
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level2;
