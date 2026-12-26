import { makeDraggable } from '../drag.js';

let cleanupFn = null;

function renderDogSVG() {
  return `
    <svg viewBox="0 0 94 90" width="84" height="80" fill="none" aria-hidden="true">
      <ellipse cx="47" cy="83" rx="28" ry="5.5" fill="rgba(0,0,0,0.34)"/>
      <!-- Wagging tail -->
      <path class="l11-dog-tail" d="M22 66 Q8 54 14 42" stroke="#c98642" stroke-width="7.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="47" cy="62" rx="22" ry="18" fill="#d99a5b"/>
      <ellipse cx="47" cy="65" rx="12" ry="11" fill="#f7dec0"/>
      <ellipse cx="25" cy="40" rx="8" ry="15" transform="rotate(14 25 40)" fill="#a66832"/>
      <ellipse cx="69" cy="40" rx="8" ry="15" transform="rotate(-14 69 40)" fill="#a66832"/>
      <circle cx="47" cy="38" r="19" fill="#e5ad70"/>
      <path d="M36 36 Q40 32 44 36" stroke="#222" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path d="M50 36 Q54 32 58 36" stroke="#222" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <ellipse cx="47" cy="44" rx="6" ry="4" fill="#222"/>
      <path d="M43 49 Q47 53 51 49" stroke="#5c3824" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M30 26 C37 8 61 8 65 24 Z" fill="#e63950"/>
      <rect x="28" y="23" width="38" height="6" rx="3" fill="#fff"/>
    </svg>
  `;
}

function renderKittenSVG(happy = false) {
  return `
    <svg class="${happy ? 'l11-kitten-happy' : 'l11-kitten-shiver'}" viewBox="0 0 88 86" width="80" height="78" fill="none" aria-hidden="true">
      <ellipse cx="44" cy="79" rx="24" ry="5" fill="rgba(0,0,0,0.3)"/>
      <ellipse cx="44" cy="60" rx="18" ry="15" fill="#c7d4e8"/>
      <!-- Flattened sad ears vs perked happy ears -->
      ${
        happy
          ? `<polygon points="26,30 23,12 37,22" fill="#c7d4e8"/><polygon points="62,30 65,12 51,22" fill="#c7d4e8"/>`
          : `<polygon points="26,32 16,24 35,25" fill="#b4c4de"/><polygon points="62,32 72,24 53,25" fill="#b4c4de"/>`
      }
      <ellipse cx="44" cy="38" rx="18" ry="15" fill="#dbe6f7"/>
      ${
        happy
          ? `<path d="M33 37 Q37 33 41 37" stroke="#1e2436" stroke-width="2.4" stroke-linecap="round" fill="none"/>
             <path d="M47 37 Q51 33 55 37" stroke="#1e2436" stroke-width="2.4" stroke-linecap="round" fill="none"/>
             <path d="M40 45 Q44 49 48 45" stroke="#5c3824" stroke-width="2" stroke-linecap="round" fill="none"/>`
          : `<circle cx="37" cy="38" r="2.8" fill="#1e2436"/>
             <circle cx="51" cy="38" r="2.8" fill="#1e2436"/>
             <path d="M40 48 Q44 44 48 48" stroke="#5c3824" stroke-width="2" stroke-linecap="round" fill="none"/>`
      }
      <polygon points="44,41 41.5,43.5 46.5,43.5" fill="#ff8ea4"/>
    </svg>
  `;
}

function renderFishSVG() {
  return `
    <svg viewBox="0 0 54 32" width="46" height="28" fill="none" aria-hidden="true">
      <polygon points="40,16 52,6 52,26" fill="#4aa8ff"/>
      <ellipse cx="23" cy="16" rx="19" ry="11" fill="#70d6ff" stroke="#d9f6ff" stroke-width="1.5"/>
      <path d="M18 11 Q23 16 18 21 M26 10 Q31 16 26 22" stroke="#2c89ba" stroke-width="1.5" fill="none"/>
      <circle cx="12" cy="14" r="2.2" fill="#1e2436"/>
    </svg>
  `;
}

function renderPlaidBlanketSVG() {
  return `
    <svg viewBox="0 0 48 36" width="42" height="32" fill="none" aria-hidden="true">
      <rect x="4" y="6" width="40" height="24" rx="5" fill="#d9384e" stroke="#ff9aa8" stroke-width="1.5"/>
      <line x1="4" y1="14" x2="44" y2="14" stroke="#ffe98a" stroke-width="2"/>
      <line x1="4" y1="22" x2="44" y2="22" stroke="#1f7a53" stroke-width="2"/>
      <line x1="16" y1="6" x2="16" y2="30" stroke="#ffe98a" stroke-width="2"/>
      <line x1="30" y1="6" x2="30" y2="30" stroke="#1f7a53" stroke-width="2"/>
    </svg>
  `;
}

function renderGiftSVG() {
  return `
    <svg viewBox="0 0 42 42" width="38" height="38" fill="none" aria-hidden="true">
      <rect x="5" y="12" width="32" height="26" rx="4" fill="#9b59ff" stroke="#d9c2ff" stroke-width="1.5"/>
      <rect x="18" y="12" width="6" height="26" fill="#ffd56b"/>
      <rect x="5" y="22" width="32" height="6" fill="#ffd56b"/>
      <circle cx="17" cy="9" r="4" fill="#ffd56b"/>
      <circle cx="25" cy="9" r="4" fill="#ffd56b"/>
    </svg>
  `;
}

const level11 = {
  id: 11,
  title: 'Праздник поровну',
  task: 'Поделись праздником, чтобы оба питомца были счастливы!',
  hint: 'Отдай котёнку рыбку, плед и подарок. А последний кусочек счастья спрятан прямо в заголовке сверху',
  winText: 'Справедливость восстановлена: теперь у обоих 100% уюта!',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l11-scene" id="l11-scene">
        <!-- 2.5D Room backdrop: patterned wallpaper, garland, white plinth, parquet floor -->
        <div class="l11-room-bg" aria-hidden="true">
          <div class="l11-wall"></div>
          <div class="l11-plinth"></div>
          <div class="l11-floor"></div>
        </div>

        <!-- Easter Egg 1: Framed two-paws picture on wall -->
        <button type="button" class="prop-btn l11-frame-btn" id="l11-frame" aria-label="Картина с двумя лапками">
          <svg viewBox="0 0 46 38" width="42" height="34" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="42" height="34" rx="5" fill="#fff6e0" stroke="#9c653c" stroke-width="3.5"/>
            <text x="23" y="24" text-anchor="middle" font-size="14">🐾🐾</text>
          </svg>
        </button>

        <!-- Easter Egg 4: Knitted Christmas stocking hanging on right wall -->
        <button type="button" class="prop-btn l11-stocking-btn" id="l11-stocking" aria-label="Новогодний носок на стене">
          <svg viewBox="0 0 38 46" width="34" height="42" fill="none" aria-hidden="true">
            <circle cx="19" cy="4" r="2.5" fill="#ffd56b"/>
            <path d="M12 8 H26 V28 C26 36 10 38 8 33 C6 28 12 26 12 22 Z" fill="#d9384e" stroke="#ff9aa8" stroke-width="1.4"/>
            <rect x="10" y="7" width="18" height="7" rx="3" fill="#ffffff"/>
          </svg>
        </button>

        <!-- Carved wooden sign hanging on strings with draggable ❤️ -->
        <div class="l11-sign-wrap">
          <div class="l11-sign-strings" aria-hidden="true"></div>
          <div class="l11-sign">
            <span>Делитесь</span>
            <span class="l11-heart-drag" id="l11-heart" aria-label="Сердечко">❤️</span>
          </div>
        </div>

        <!-- Two cozy sides -->
        <div class="l11-split">
          <!-- Left: Happy Dog (100%) -->
          <div class="l11-side l11-side--dog">
            <div class="l11-meter">
              <div class="l11-meter-bar" style="width:100%"></div>
              <span>🐶 100%</span>
            </div>
            <div class="l11-pet l11-dog-wrap">
              ${renderDogSVG()}
              <!-- Easter Egg 2: Dog's springy Santa hat pom-pom -->
              <button type="button" class="prop-btn l11-pompom-btn" id="l11-pompom" aria-label="Помпон на колпаке пса"></button>
            </div>
            <div class="l11-rug l11-rug--dog">
              <div class="l11-goodie" id="l11-fish" aria-label="Глянцевая рыбка">${renderFishSVG()}</div>
              <div class="l11-goodie" id="l11-blanket" aria-label="Клетчатый плед">${renderPlaidBlanketSVG()}</div>
              <div class="l11-goodie" id="l11-gift" aria-label="Подарочная коробка">${renderGiftSVG()}</div>
            </div>
          </div>

          <!-- Right: Kitten (starts at 0%, glows warmly at 100%) -->
          <div class="l11-side l11-side--cat" id="l11-kitten-zone">
            <div class="l11-meter">
              <div class="l11-meter-bar l11-meter-bar--cat" id="l11-cat-bar" style="width:0%"></div>
              <span id="l11-cat-pct">🐱 0%</span>
            </div>
            <div class="l11-pet" id="l11-kitten-pet">${renderKittenSVG(false)}</div>
            <div class="l11-rug l11-rug--cat" id="l11-cat-rug">
              <span class="l11-received" id="l11-received"></span>
              <span class="l11-static-bowl" title="Миска котёнка">🥣</span>
            </div>
          </div>
        </div>

        <!-- Easter Egg 3: Squeaky mouse/bone toy in floor corner -->
        <button type="button" class="prop-btn l11-toy-btn" id="l11-toy" aria-label="Игрушка-пищалка">🦴</button>
      </div>
    `;

    const frameBtn = container.querySelector('#l11-frame');
    const stockingBtn = container.querySelector('#l11-stocking');
    const pompomBtn = container.querySelector('#l11-pompom');
    const toyBtn = container.querySelector('#l11-toy');
    const kittenZone = container.querySelector('#l11-kitten-zone');
    const kittenPet = container.querySelector('#l11-kitten-pet');
    const catBar = container.querySelector('#l11-cat-bar');
    const catPct = container.querySelector('#l11-cat-pct');
    const receivedEl = container.querySelector('#l11-received');
    const fishEl = container.querySelector('#l11-fish');
    const blanketEl = container.querySelector('#l11-blanket');
    const giftEl = container.querySelector('#l11-gift');
    const heartEl = container.querySelector('#l11-heart');

    let score = 0;
    let won = false;
    let winTimer = null;
    const draggables = [];

    const bounce = (el) => {
      el.classList.remove('is-prop-hop');
      void el.offsetWidth;
      el.classList.add('is-prop-hop');
    };

    // 4 Easter Eggs
    const onFrameClick = () => {
      bounce(frameBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(frameBtn, { type: 'star', count: 6, spread: 34 });
      const r = frameBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.bottom + 8, 'Дружба — лучшая валюта');
    };

    const onPompomClick = () => {
      bounce(pompomBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(pompomBtn, { type: 'snow', count: 5, spread: 28 });
      const r = pompomBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Колпак сидит идеально');
    };

    const onToyClick = () => {
      bounce(toyBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(toyBtn, { type: 'sparkle', count: 6, spread: 32 });
      const r = toyBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.top, 'Писк! Игрушка-антистресс');
    };

    const onStockingClick = () => {
      bounce(stockingBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(stockingBtn, { type: 'sparkle', count: 7, colors: ['#ffe98a', '#ff6b81'], spread: 36 });
      const r = stockingBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.bottom + 8, 'Там ещё пара конфет припрятана');
    };

    frameBtn.addEventListener('click', onFrameClick);
    pompomBtn.addEventListener('click', onPompomClick);
    toyBtn.addEventListener('click', onToyClick);
    stockingBtn.addEventListener('click', onStockingClick);

    const addHappiness = (amount, icon, reactionText) => {
      score = Math.min(100, score + amount);
      catBar.style.width = `${score}%`;
      catPct.textContent = `🐱 ${score}%`;
      if (icon) {
        const span = document.createElement('span');
        span.textContent = icon;
        receivedEl.appendChild(span);
      }
      ctx.sfx?.snap?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(kittenPet, {
        type: score >= 100 ? 'heart' : 'star',
        count: score >= 100 ? 12 : 8,
        spread: 54,
      });

      if (reactionText) {
        const r = kittenPet.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2, r.top, reactionText);
      }

      if (score >= 100 && !won) {
        won = true;
        kittenZone.classList.add('is-warm-glow');
        kittenPet.innerHTML = renderKittenSVG(true);
        ctx.sfx?.merge?.();
        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 780);
      }
    };

    const bindGoodie = (el, icon, reaction) => {
      const d = makeDraggable(el, {
        targets: [kittenZone],
        snapBack: true,
        onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
        onMove({ hitTarget }) { kittenZone.classList.toggle('is-hover', Boolean(hitTarget)); },
        onEnd({ hitTarget }) {
          kittenZone.classList.remove('is-hover');
          if (!hitTarget || won) return false;
          el.classList.add('is-used');
          d.setDisabled(true);
          addHappiness(25, icon, reaction);
          return true;
        },
      });
      draggables.push(d);
    };

    bindGoodie(fishEl, '🐟', 'Пёс: «Мне рыбка всё равно не нужна!»');
    bindGoodie(blanketEl, '🧣', 'Мягкий плед согрел котёнка!');
    bindGoodie(giftEl, '🎁', 'Ура, свой подарочек!');

    const heartDrag = makeDraggable(heartEl, {
      targets: [kittenZone],
      snapBack: true,
      onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
      onMove({ hitTarget }) { kittenZone.classList.toggle('is-hover', Boolean(hitTarget)); },
      onEnd({ hitTarget }) {
        kittenZone.classList.remove('is-hover');
        if (!hitTarget || won) return false;
        heartEl.classList.add('is-used');
        heartDrag.setDisabled(true);
        addHappiness(25, '❤️', 'Теперь 100% уюта у обоих! ❤️');
        return true;
      },
    });
    draggables.push(heartDrag);

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      frameBtn.removeEventListener('click', onFrameClick);
      pompomBtn.removeEventListener('click', onPompomClick);
      toyBtn.removeEventListener('click', onToyClick);
      stockingBtn.removeEventListener('click', onStockingClick);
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

export default level11;
