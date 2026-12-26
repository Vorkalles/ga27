import { makeDraggable } from '../drag.js';

let cleanupFn = null;

function renderCatSVG(happy = false) {
  const eyes = happy
    ? `
      <path d="M27 33 Q31 29 35 33" stroke="#1e2436" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path d="M43 33 Q47 29 51 33" stroke="#1e2436" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    `
    : `
      <g class="l6-cat-eye">
        <circle cx="31" cy="33" r="3" fill="#1e2436"/>
        <circle cx="32" cy="32" r="1" fill="#ffffff"/>
      </g>
      <g class="l6-cat-eye">
        <circle cx="47" cy="33" r="3" fill="#1e2436"/>
        <circle cx="48" cy="32" r="1" fill="#ffffff"/>
      </g>
    `;

  return `
    <svg viewBox="0 0 78 72" width="74" height="68" fill="none" aria-hidden="true">
      <!-- Tail hanging down & wagging -->
      <path class="${happy ? '' : 'l6-cat-tail'}" d="M56 54 Q70 58 67 70" stroke="#f0a85b" stroke-width="6" stroke-linecap="round" fill="none"/>
      <ellipse cx="39" cy="50" rx="19" ry="14" fill="#f5b971"/>
      <polygon points="22,26 19,10 33,19" fill="#f5b971"/>
      <polygon points="23,23 22,14 30,19" fill="#ff9eb5"/>
      <polygon points="56,26 59,10 45,19" fill="#f5b971"/>
      <polygon points="55,23 56,14 48,19" fill="#ff9eb5"/>
      <ellipse cx="39" cy="33" rx="19" ry="15" fill="#f7c586"/>
      <path d="M35 20 L35 24 M39 19 L39 24 M43 20 L43 24" stroke="#c97a34" stroke-width="2" stroke-linecap="round"/>
      ${eyes}
      <polygon points="39,37 36.5,39.5 41.5,39.5" fill="#eb6e80"/>
      <path d="M35 41 Q39 44 43 41" stroke="#5c3824" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <path d="M16 35 L25 36 M16 40 L25 39 M53 36 L62 35 M53 39 L62 40" stroke="#7d583d" stroke-width="1.4" stroke-linecap="round"/>
    </svg>
  `;
}

function renderBowSVG(width = 48, height = 36) {
  return `
    <svg viewBox="0 0 60 44" width="${width}" height="${height}" fill="none" aria-hidden="true">
      <path d="M30 22 L10 8 C5 14 5 28 10 34 Z" fill="#e63950" stroke="#ff99a8" stroke-width="1.6"/>
      <path d="M30 22 L50 8 C55 14 55 28 50 34 Z" fill="#e63950" stroke="#ff99a8" stroke-width="1.6"/>
      <path d="M26 26 L18 41 L25 38 L29 27 Z" fill="#c7283e"/>
      <path d="M34 26 L42 41 L35 38 L31 27 Z" fill="#c7283e"/>
      <circle cx="30" cy="22" r="7" fill="#ff546b" stroke="#ffd1d8" stroke-width="1.6"/>
    </svg>
  `;
}

function renderCardboardBoxSVG() {
  return `
    <svg viewBox="0 0 100 72" width="90" height="64" fill="none" aria-hidden="true">
      <polygon points="14,22 24,10 50,14 48,24" fill="#c79558"/>
      <polygon points="86,22 76,10 50,14 52,24" fill="#b88449"/>
      <polygon points="14,22 50,14 86,22 50,30" fill="#5e3e20"/>
      <rect x="14" y="22" width="72" height="44" rx="5" fill="#d9a566" stroke="#8f6132" stroke-width="2"/>
      <polygon points="14,22 48,22 44,34 8,30" fill="#e6b67a" stroke="#9e6d3b" stroke-width="1.5"/>
      <polygon points="86,22 52,22 56,34 92,30" fill="#e6b67a" stroke="#9e6d3b" stroke-width="1.5"/>
      <path d="M44 46 L56 46 M50 40 L50 52" stroke="#8f6132" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
    </svg>
  `;
}

function renderCatInBoxSVG() {
  return `
    <svg viewBox="0 0 112 94" width="110" height="92" fill="none" aria-hidden="true">
      <g transform="translate(17, 4)">
        ${renderCatSVG(true).replace(/<svg[^>]*>|<\/svg>/g, '')}
      </g>
      <rect x="16" y="46" width="80" height="42" rx="6" fill="#d9a566" stroke="#8f6132" stroke-width="2"/>
      <polygon points="16,46 54,46 50,58 10,54" fill="#e6b67a" stroke="#9e6d3b" stroke-width="1.5"/>
      <polygon points="96,46 58,46 62,58 102,54" fill="#e6b67a" stroke="#9e6d3b" stroke-width="1.5"/>
      <ellipse cx="42" cy="48" rx="6.5" ry="4.5" fill="#f7c586" stroke="#c97a34" stroke-width="1.2"/>
      <ellipse cx="70" cy="48" rx="6.5" ry="4.5" fill="#f7c586" stroke="#c97a34" stroke-width="1.2"/>
    </svg>
  `;
}

function renderYarnSVG() {
  return `
    <svg viewBox="0 0 50 50" width="44" height="44" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="18" fill="#8d5bff" stroke="#cfb8ff" stroke-width="1.6"/>
      <path d="M10 18 Q24 10 38 18 M8 27 Q24 20 40 28 M14 36 Q26 30 37 35" stroke="#5325b8" stroke-width="2.2" fill="none"/>
      <path d="M38 35 Q46 39 45 45" stroke="#b996ff" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>
  `;
}

const level6 = {
  id: 6,
  title: 'Заведи кошку с бантиком',
  task: 'Сними кошку с ёлки и сделай её самой нарядной',
  hint: 'Ни одна кошка в мире не устоит перед пустой коробкой. А потом не забудь бантик!',
  winText: 'Кошка уютно устроилась в коробке и при полном параде. Миссия выполнена!',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l6-scene">
        <!-- 2.5D Room Background: garland, small snowy window, festive shelf with stockings, plinth, warm rug -->
        <div class="l6-room-bg" aria-hidden="true">
          <div class="l6-wall">
            <!-- Top twinkling garland -->
            <svg class="l6-garland-svg" viewBox="0 0 360 36" preserveAspectRatio="none" fill="none">
              <path d="M0 8 Q90 30 180 12 T360 12" stroke="#ffd56b" stroke-width="2" opacity="0.65"/>
              <circle class="l6-light" cx="38" cy="18" r="4" fill="#ff6b81"/>
              <circle class="l6-light" cx="88" cy="24" r="4" fill="#ffe98a" style="animation-delay:0.4s"/>
              <circle class="l6-light" cx="140" cy="18" r="4" fill="#70e4ff" style="animation-delay:0.8s"/>
              <circle class="l6-light" cx="218" cy="16" r="4" fill="#ff6b81" style="animation-delay:0.2s"/>
              <circle class="l6-light" cx="270" cy="22" r="4" fill="#ffe98a" style="animation-delay:0.6s"/>
              <circle class="l6-light" cx="322" cy="16" r="4" fill="#7cff9b" style="animation-delay:1s"/>
            </svg>

            <!-- Small snowy window on left wall -->
            <div class="l6-side-window">
              <svg viewBox="0 0 64 74" width="100%" height="100%" fill="none">
                <rect x="2" y="2" width="60" height="70" rx="6" fill="#0a1636" stroke="#8c5f3f" stroke-width="4"/>
                <circle cx="18" cy="20" r="1.8" fill="#fff" opacity="0.85"/>
                <circle cx="44" cy="28" r="1.6" fill="#9be7ff" opacity="0.8"/>
                <circle cx="28" cy="46" r="1.8" fill="#fff" opacity="0.75"/>
                <path d="M4 62 Q32 54 60 62 L60 70 L4 70 Z" fill="#d9eeff" opacity="0.6"/>
                <line x1="32" y1="2" x2="32" y2="72" stroke="#8c5f3f" stroke-width="3"/>
                <line x1="2" y1="38" x2="62" y2="38" stroke="#8c5f3f" stroke-width="3"/>
              </svg>
            </div>

            <!-- Cozy wooden shelf with candle & Christmas stockings on right wall -->
            <div class="l6-side-shelf">
              <svg viewBox="0 0 74 72" width="100%" height="100%" fill="none">
                <!-- Candle -->
                <rect x="16" y="14" width="10" height="18" rx="2" fill="#fff3d6"/>
                <path class="l4-flame" d="M21 6 C24 10 24 14 21 15 C18 14 18 10 21 6 Z" fill="#ffb84d"/>
                <!-- Mini tree figurine -->
                <polygon points="48,12 38,32 58,32" fill="#22855a"/>
                <!-- Shelf board -->
                <rect x="4" y="32" width="66" height="7" rx="3" fill="#8f5d38" stroke="#b57d51" stroke-width="1.2"/>
                <!-- Stockings hanging -->
                <path d="M18 39 V54 C18 58 11 58 11 62 C11 66 24 66 26 60 V39 Z" fill="#d9384e"/>
                <rect x="17" y="39" width="10" height="5" rx="2" fill="#ffffff"/>
                <path d="M48 39 V52 C48 56 42 56 42 60 C42 64 54 64 56 58 V39 Z" fill="#248f60"/>
                <rect x="47" y="39" width="10" height="5" rx="2" fill="#ffe98a"/>
              </svg>
            </div>
          </div>
          <div class="l6-plinth"></div>
          <div class="l6-floor">
            <div class="l6-rug"></div>
          </div>
        </div>

        <div class="lvl-bubble-slot">
          <div class="lvl-bubble lvl-bubble--ghost" id="l6-bubble" aria-live="polite"></div>
        </div>

        <div class="l6-playfield">
          <!-- Tall lush Christmas tree (~62% height) with Cat perched on the very apex & Bow on middle branch -->
          <div class="l6-tree-wrap">
            <svg class="l6-tree-svg" viewBox="0 0 240 310" fill="none" aria-label="Высокая новогодняя ёлка">
              <ellipse cx="120" cy="296" rx="76" ry="12" fill="rgba(0,0,0,0.34)"/>
              <rect x="106" y="254" width="28" height="42" rx="5" fill="#6f4324"/>
              <!-- 4 lush tiers -->
              <polygon points="120,26 78,96 162,96" fill="#228c5f"/>
              <polygon points="120,66 60,150 180,150" fill="#1c7850"/>
              <polygon points="120,114 42,208 198,208" fill="#166342"/>
              <polygon points="120,164 24,264 216,264" fill="#114f34"/>
              <!-- Warm garlands -->
              <path d="M84 94 Q120 112 156 94" stroke="#ffd56b" stroke-width="3" stroke-linecap="round" fill="none"/>
              <path d="M68 146 Q120 166 172 146" stroke="#ffd56b" stroke-width="3" stroke-linecap="round" fill="none"/>
              <path d="M50 202 Q120 226 190 202" stroke="#ffd56b" stroke-width="3.2" stroke-linecap="round" fill="none"/>
              <path d="M34 256 Q120 278 206 256" stroke="#ffd56b" stroke-width="3.2" stroke-linecap="round" fill="none"/>
              <!-- Ornaments & lights -->
              <circle cx="102" cy="82" r="6" fill="#ff6b81"/>
              <circle cx="142" cy="116" r="6.5" fill="#6ee2ff"/>
              <circle cx="88" cy="142" r="7" fill="#ffd56b"/>
              <circle cx="156" cy="182" r="7" fill="#ffa94d"/>
              <circle cx="78" cy="196" r="6.5" fill="#c28bff"/>
              <circle cx="118" cy="218" r="7.5" fill="#ff6b81"/>
              <circle cx="64" cy="244" r="7" fill="#6ee2ff"/>
              <circle cx="170" cy="246" r="7.5" fill="#ffd56b"/>
            </svg>

            <!-- Cat perched directly on the very top of the tree -->
            <div class="l6-cat-top" id="l6-cat-top" aria-label="Кошка на макушке ёлки">
              ${renderCatSVG(false)}
            </div>

            <!-- Draggable red bow integrated onto a middle branch with subtle golden shimmer -->
            <div class="l6-bow" id="l6-bow" aria-label="Красный бантик на ветке">
              ${renderBowSVG(46, 34)}
            </div>
          </div>

          <!-- Interactive wrapped gifts stack -->
          <button type="button" class="prop-btn l6-gifts-btn" id="l6-gifts" aria-label="Запечатанные подарки">
            <svg viewBox="0 0 70 64" width="60" height="54" fill="none" aria-hidden="true">
              <rect x="4" y="26" width="44" height="34" rx="5" fill="#c93652" stroke="#ff96aa" stroke-width="1.5"/>
              <rect x="22" y="26" width="8" height="34" fill="#ffd56b"/>
              <rect x="4" y="39" width="44" height="7" fill="#ffd56b"/>
              <rect x="28" y="10" width="34" height="26" rx="4" fill="#2d74c4" stroke="#8ec5ff" stroke-width="1.5"/>
              <rect x="42" y="10" width="6" height="26" fill="#ff788c"/>
              <rect x="28" y="20" width="34" height="6" fill="#ff788c"/>
            </svg>
          </button>

          <!-- False decoy: draggable yarn ball -->
          <div class="l6-yarn" id="l6-yarn" aria-label="Клубок ниток">
            ${renderYarnSVG()}
          </div>

          <div class="l6-tree-base" id="l6-tree-base" aria-label="Подножие ёлки">
            <div class="l6-cat-in-box" id="l6-cat-in-box">
              ${renderCatInBoxSVG()}
              <div class="l6-bow-on-cat" id="l6-bow-on-cat">
                ${renderBowSVG(38, 28)}
              </div>
            </div>
          </div>

          <div class="l6-box-corner" id="l6-box" aria-label="Пустая картонная коробка">
            ${renderCardboardBoxSVG()}
          </div>
        </div>
      </div>
    `;

    const bubbleEl = container.querySelector('#l6-bubble');
    const catTopEl = container.querySelector('#l6-cat-top');
    const bowEl = container.querySelector('#l6-bow');
    const giftsBtn = container.querySelector('#l6-gifts');
    const yarnEl = container.querySelector('#l6-yarn');
    const treeBaseEl = container.querySelector('#l6-tree-base');
    const boxEl = container.querySelector('#l6-box');
    const catInBoxEl = container.querySelector('#l6-cat-in-box');
    const bowOnCatEl = container.querySelector('#l6-bow-on-cat');

    let catInBox = false;
    let finished = false;
    let bubbleTimer = null;
    let winTimer = null;

    const showBubble = (text) => {
      bubbleEl.textContent = text;
      bubbleEl.classList.add('is-visible');
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        bubbleEl.classList.remove('is-visible');
      }, 2600);
    };

    const dodgeCat = () => {
      if (catInBox) return;
      ctx.sfx?.error?.();
      ctx.haptic.impact('light');
      catTopEl.classList.remove('is-dodge');
      void catTopEl.offsetWidth;
      catTopEl.classList.add('is-dodge');
      showBubble('Мяу! С такой высоты просто так не слезу');
    };

    const onCatPointerDown = (e) => {
      e.preventDefault();
      dodgeCat();
    };
    catTopEl.addEventListener('pointerdown', onCatPointerDown);

    const onGiftsClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      giftsBtn.classList.remove('is-shake');
      void giftsBtn.offsetWidth;
      giftsBtn.classList.add('is-shake');
      const r = giftsBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 20, r.top, 'Рано! Ещё нет 00:00 🎁');
    };
    giftsBtn.addEventListener('click', onGiftsClick);

    const yarnDrag = makeDraggable(yarnEl, {
      targets: [treeBaseEl],
      snapBack: true,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onEnd({ hitTarget }) {
        if (hitTarget && !catInBox) {
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          showBubble('Не-а, слишком просто 🧶');
        }
        return false;
      },
    });

    const boxDrag = makeDraggable(boxEl, {
      targets: [treeBaseEl],
      snapBack: true,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onMove({ hitTarget }) {
        treeBaseEl.classList.toggle('is-hover', Boolean(hitTarget));
      },
      onEnd({ hitTarget }) {
        treeBaseEl.classList.remove('is-hover');
        if (!hitTarget || catInBox) return false;

        catInBox = true;
        boxEl.classList.add('is-used');
        boxDrag.setDisabled(true);
        catTopEl.classList.add('is-gone');
        treeBaseEl.classList.add('is-filled');
        catInBoxEl.classList.add('is-visible');
        ctx.sfx?.snap?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(treeBaseEl, { type: 'sparkle', count: 9, spread: 54 });
        showBubble('Коробка?! Мяу! Остался бантик 🎀');
        return true;
      },
    });

    const bowDrag = makeDraggable(bowEl, {
      targets: () => (catInBox ? [catInBoxEl, treeBaseEl] : [catTopEl]),
      snapBack: true,
      onStart() {
        ctx.sfx?.drag?.();
        ctx.haptic.impact('light');
      },
      onEnd({ hitTarget }) {
        if (!hitTarget || finished) return false;
        if (!catInBox) {
          dodgeCat();
          return false;
        }

        finished = true;
        bowEl.classList.add('is-used');
        bowDrag.setDisabled(true);
        yarnDrag.setDisabled(true);
        bowOnCatEl.classList.add('is-visible');
        ctx.sfx?.merge?.();
        ctx.haptic.impact('medium');
        ctx.particles?.spawnFromElement?.(catInBoxEl, { type: 'heart', count: 12, spread: 64 });
        showBubble('Идеальная новогодняя кошка! ✨');

        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 680);
        return true;
      },
    });

    cleanupFn = () => {
      if (bubbleTimer) clearTimeout(bubbleTimer);
      if (winTimer) clearTimeout(winTimer);
      catTopEl.removeEventListener('pointerdown', onCatPointerDown);
      giftsBtn.removeEventListener('click', onGiftsClick);
      yarnDrag.destroy();
      boxDrag.destroy();
      bowDrag.destroy();
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level6;
