import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const level8 = {
  id: 8,
  title: 'Гости через 5 минут!',
  task: 'Наведи идеальный порядок до прихода гостей!',
  hint: 'Убери 5 вещей: носки в корзину, плед разгладь свайпом, табуретку заклей скотчем, тарелки убери, а работу — в мусорку',
  winText: 'Идеальный порядок за минуту до звонка в дверь. Мастер-класс!',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l8-scene">
        <!-- Strict 2.5D Room: Wall 0-52%, White Plinth at 52%, Parquet Floor 52-100% -->
        <div class="l8-room-bg" aria-hidden="true">
          <div class="l8-wall">
            <!-- Bunting strictly along top edge 0-6% -->
            <svg class="l8-bunting" viewBox="0 0 360 28" preserveAspectRatio="none" fill="none">
              <path d="M0 3 Q90 18 180 6 T360 5" stroke="#ffd56b" stroke-width="1.6" opacity="0.7"/>
              <polygon points="28,8 46,11 35,23" fill="#e84a5f"/>
              <polygon points="74,11 92,12 83,25" fill="#ffd56b"/>
              <polygon points="122,9 140,8 132,22" fill="#24a170"/>
              <polygon points="214,9 232,11 221,24" fill="#5ce1e6"/>
              <polygon points="262,10 280,9 271,24" fill="#e84a5f"/>
              <polygon points="310,7 328,5 320,19" fill="#ffd56b"/>
            </svg>
          </div>
          <div class="l8-plinth"></div>
          <div class="l8-floor">
            <!-- Real fringed fabric rug (no dashed border!) centered on floor 60-82% -->
            <div class="l8-rug"></div>
          </div>
        </div>

        <!-- Status badges cleanly BELOW bunting flags (top: 7%) -->
        <div class="l8-topbar">
          <span class="l8-rush-badge">🔔 Гости почти у двери!</span>
          <span class="l8-counter" id="l8-counter">Порядок: 0 / 5</span>
        </div>

        <!-- Grounded Interactive Room -->
        <div class="l8-playfield">
          <!-- Wall Easter Eggs (mounted cleanly on upper wall) -->
          <button type="button" class="prop-btn l8-clock-btn" id="l8-clock" aria-label="Настенные часы 23:55">
            <svg viewBox="0 0 46 46" width="38" height="38" fill="none" aria-hidden="true">
              <circle cx="23" cy="23" r="20" fill="#fff7e6" stroke="#b57d51" stroke-width="3.2"/>
              <line x1="23" y1="23" x2="23" y2="12" stroke="#2a221b" stroke-width="2.4" stroke-linecap="round"/>
              <line x1="23" y1="23" x2="17" y2="14" stroke="#2a221b" stroke-width="2" stroke-linecap="round"/>
              <line class="l8-clock-sec" x1="23" y1="23" x2="23" y2="10" stroke="#e63950" stroke-width="1.3" stroke-linecap="round"/>
              <circle cx="23" cy="23" r="2" fill="#2a221b"/>
            </svg>
          </button>

          <button type="button" class="prop-btn l8-frame-btn is-crooked" id="l8-frame" aria-label="Кривая картина на стене">
            <svg viewBox="0 0 48 38" width="44" height="34" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="44" height="34" rx="4" fill="#1e3c72" stroke="#d49b35" stroke-width="3.5"/>
              <polygon points="8,32 20,16 30,32" fill="#3a6bb5"/>
              <polygon points="22,32 33,18 42,32" fill="#2b5594"/>
              <circle cx="34" cy="11" r="3.5" fill="#ffe98a"/>
            </svg>
          </button>

          <!-- GROUNDED FURNITURE ALONG FLOOR LINE (52-62%) -->
          <!-- Target 1: Wicker laundry basket standing ON floor left (no text label!) -->
          <div class="l8-target l8-basket" id="l8-basket" aria-label="Плетёная корзина для белья">
            <svg viewBox="0 0 70 64" width="66" height="60" fill="none" aria-hidden="true">
              <defs>
                <pattern id="l8Wicker" width="8" height="8" patternUnits="userSpaceOnUse">
                  <rect width="8" height="8" fill="#96623a"/>
                  <path d="M0 4 H8 M4 0 V8" stroke="#613c20" stroke-width="1.4"/>
                </pattern>
              </defs>
              <ellipse cx="35" cy="59" rx="25" ry="4.5" fill="rgba(0,0,0,0.4)"/>
              <path d="M8 14 H62 L54 58 H16 Z" fill="url(#l8Wicker)" stroke="#d4a373" stroke-width="2.2"/>
              <ellipse cx="35" cy="14" rx="27" ry="6" fill="#59361d" stroke="#d4a373" stroke-width="1.8"/>
            </svg>
          </div>

          <!-- Easter Egg 4: Potted ficus standing ON floor between basket & sofa -->
          <button type="button" class="prop-btn l8-ficus-btn" id="l8-ficus" aria-label="Фикус с мишурой">
            <svg viewBox="0 0 46 62" width="42" height="56" fill="none" aria-hidden="true">
              <ellipse cx="23" cy="58" rx="14" ry="3.5" fill="rgba(0,0,0,0.38)"/>
              <polygon points="12,38 34,38 30,57 16,57" fill="#b85b3a" stroke="#e08968" stroke-width="1.4"/>
              <rect x="21" y="22" width="4" height="17" fill="#6b4123"/>
              <ellipse cx="15" cy="24" rx="9" ry="6" transform="rotate(-24 15 24)" fill="#248f60"/>
              <ellipse cx="31" cy="22" rx="9" ry="6" transform="rotate(22 31 22)" fill="#1d7850"/>
              <ellipse cx="23" cy="14" rx="8" ry="6" fill="#2ba871"/>
              <path d="M12 24 Q23 30 34 22" stroke="#ffd56b" stroke-width="2.4" stroke-dasharray="3 2" fill="none"/>
            </svg>
          </button>

          <!-- Task 2: Sofa legs grounded squarely on floor line (bottom ~57%) + cat tail underneath -->
          <div class="l8-sofa" id="l8-sofa">
            <button type="button" class="prop-btn l8-cat-tail-btn" id="l8-cat-tail" aria-label="Кошачий хвост под диваном">
              <svg viewBox="0 0 42 22" width="38" height="20" fill="none" aria-hidden="true">
                <path d="M2 12 Q18 18 36 8" stroke="#f0a85b" stroke-width="7" stroke-linecap="round" fill="none"/>
                <path d="M12 15 Q22 16 32 10" stroke="#a65f24" stroke-width="7" stroke-dasharray="4 5" stroke-linecap="round" fill="none"/>
              </svg>
            </button>

            <svg class="l8-sofa-svg" viewBox="0 0 154 84" width="144" height="78" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="l8SofaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#7c5ca8"/><stop offset="100%" stop-color="#473163"/>
                </linearGradient>
              </defs>
              <ellipse cx="77" cy="78" rx="66" ry="5.5" fill="rgba(0,0,0,0.4)"/>
              <rect x="14" y="10" width="126" height="40" rx="13" fill="url(#l8SofaGrad)" stroke="#9e7ec9" stroke-width="1.6"/>
              <rect x="20" y="18" width="22" height="19" rx="6" transform="rotate(-10 20 18)" fill="#ffd56b"/>
              <rect x="112" y="18" width="22" height="19" rx="6" transform="rotate(10 112 18)" fill="#ff7a8c"/>
              <rect x="4" y="28" width="17" height="38" rx="8" fill="#5e4380" stroke="#9274ba" stroke-width="1.2"/>
              <rect x="133" y="28" width="17" height="38" rx="8" fill="#5e4380" stroke="#9274ba" stroke-width="1.2"/>
              <rect x="18" y="40" width="118" height="26" rx="8" fill="#6f5196" stroke="#9e7ec9" stroke-width="1.2"/>
              <rect x="16" y="66" width="10" height="10" rx="2" fill="#4a2e1a"/>
              <rect x="128" y="66" width="10" height="10" rx="2" fill="#4a2e1a"/>
            </svg>

            <div class="l8-blanket" id="l8-blanket" aria-label="Мятый плед — свайпни, чтобы сложить">
              <span class="l8-blanket-hint" id="l8-blanket-hint">↔ Плед</span>
            </div>
          </div>

          <!-- Target 4: Kitchen cabinet & sink standing ON floor right (no text label!) -->
          <div class="l8-target l8-sink" id="l8-sink" aria-label="Кухонная раковина">
            <svg viewBox="0 0 74 70" width="70" height="66" fill="none" aria-hidden="true">
              <ellipse cx="37" cy="65" rx="31" ry="4.5" fill="rgba(0,0,0,0.4)"/>
              <rect x="6" y="4" width="62" height="16" rx="2" fill="#2b426b" stroke="#5a7bb3" stroke-width="1.2"/>
              <line x1="21" y1="4" x2="21" y2="20" stroke="#5a7bb3" stroke-width="0.9"/>
              <line x1="37" y1="4" x2="37" y2="20" stroke="#5a7bb3" stroke-width="0.9"/>
              <line x1="53" y1="4" x2="53" y2="20" stroke="#5a7bb3" stroke-width="0.9"/>
              <rect x="6" y="20" width="62" height="44" rx="4" fill="#3a527a" stroke="#7a99c9" stroke-width="1.8"/>
              <line x1="37" y1="26" x2="37" y2="62" stroke="#283a59" stroke-width="1.5"/>
              <circle cx="31" cy="42" r="2.2" fill="#ffd56b"/><circle cx="43" cy="42" r="2.2" fill="#ffd56b"/>
              <ellipse cx="37" cy="20" rx="24" ry="6" fill="#dce9fa"/>
              <path d="M47 20 V10 C47 6 40 6 40 12" stroke="#c8d8ed" stroke-width="3.2" stroke-linecap="round" fill="none"/>
            </svg>
          </div>

          <!-- Compact 2.5D Wooden Coffee Table standing on the rug -->
          <div class="l8-coffee-table" aria-hidden="true">
            <svg viewBox="0 0 132 52" width="128" height="50" fill="none">
              <ellipse cx="66" cy="47" rx="58" ry="5" fill="rgba(0,0,0,0.34)"/>
              <polygon points="10,8 122,8 130,22 2,22" fill="#a86f42" stroke="#d9a473" stroke-width="1.5"/>
              <rect x="4" y="22" width="124" height="7" rx="2" fill="#7a4c28"/>
              <rect x="14" y="29" width="8" height="17" rx="2" fill="#59351a"/>
              <rect x="110" y="29" width="8" height="17" rx="2" fill="#59351a"/>
            </svg>
          </div>

          <!-- LOWER FLOOR ITEMS (cleanly spaced, zero overlap) -->
          <!-- Task 3: Broken wooden stool (left) -->
          <div class="l8-target l8-stool" id="l8-stool" aria-label="Сломанная табуретка">
            <svg viewBox="0 0 72 68" width="66" height="62" fill="none" aria-hidden="true">
              <ellipse cx="36" cy="62" rx="24" ry="4.5" fill="rgba(0,0,0,0.38)"/>
              <rect x="8" y="10" width="56" height="11" rx="4" fill="#b37846" stroke="#deb083" stroke-width="1.5"/>
              <rect x="14" y="21" width="8" height="39" rx="2" fill="#7a4c28"/>
              <g class="l8-broken-leg" id="l8-broken-leg">
                <rect x="48" y="21" width="8" height="18" rx="2" fill="#7a4c28"/>
                <path d="M48 39 L56 36" stroke="#ffe0a3" stroke-width="1.5"/>
                <rect x="52" y="38" width="8" height="21" rx="2" transform="rotate(20 52 38)" fill="#7a4c28"/>
              </g>
              <rect class="l8-tape-patch" id="l8-tape-patch" x="45" y="32" width="15" height="12" rx="2.5" fill="#2e90ff" stroke="#a6d4ff" stroke-width="1.2"/>
            </svg>
          </div>

          <!-- Target 5: Metal mesh trash bin standing ON floor right (no text label!) -->
          <div class="l8-target l8-trash" id="l8-trash" aria-label="Металлическая урна">
            <svg viewBox="0 0 60 64" width="56" height="60" fill="none" aria-hidden="true">
              <defs>
                <pattern id="l8Mesh" width="6" height="6" patternUnits="userSpaceOnUse">
                  <path d="M0 0 L6 6 M6 0 L0 6" stroke="#8092b0" stroke-width="0.9"/>
                </pattern>
              </defs>
              <ellipse cx="30" cy="60" rx="18" ry="4" fill="rgba(0,0,0,0.4)"/>
              <polygon points="8,12 52,12 44,58 16,58" fill="#293245" stroke="#9eb0cf" stroke-width="2"/>
              <polygon points="10,14 50,14 43,56 17,56" fill="url(#l8Mesh)" opacity="0.72"/>
              <ellipse cx="30" cy="12" rx="22" ry="4.5" fill="#1b2230" stroke="#b8c9e6" stroke-width="1.6"/>
            </svg>
          </div>

          <!-- Draggable 1: Scattered socks on floor near rug (clear of stool!) -->
          <div class="l8-drag-item l8-socks" id="l8-socks" aria-label="Разбросанные носки">
            <svg viewBox="0 0 58 46" width="52" height="42" fill="none" aria-hidden="true">
              <ellipse cx="29" cy="40" rx="22" ry="4" fill="rgba(0,0,0,0.32)"/>
              <path d="M12 6 H24 V26 L12 34 C7 36 4 30 8 25 L12 22 Z" fill="#ff6b81" stroke="#ffc2cc" stroke-width="1.4"/>
              <path d="M32 10 H44 V28 L54 34 C57 38 52 43 46 40 L32 32 Z" fill="#ffd56b" stroke="#fff2b8" stroke-width="1.4"/>
            </svg>
          </div>

          <!-- Draggable 3: Isometric cylindrical blue tape roll with peeled tab -->
          <div class="l8-drag-item l8-tape" id="l8-tape" aria-label="Рулон синего скотча">
            <svg viewBox="0 0 56 44" width="52" height="40" fill="none" aria-hidden="true">
              <ellipse cx="26" cy="38" rx="19" ry="5" fill="rgba(0,0,0,0.35)"/>
              <!-- Cylindrical body -->
              <path d="M8 16 V28 C8 34 16 38 26 38 C36 38 44 34 44 28 V16 Z" fill="#1769d1" stroke="#7ab8ff" stroke-width="1.4"/>
              <!-- Top ellipse & cardboard inner core -->
              <ellipse cx="26" cy="16" rx="18" ry="8" fill="#2e90ff" stroke="#a6d4ff" stroke-width="1.5"/>
              <ellipse cx="26" cy="16" rx="9" ry="4" fill="#d9b486" stroke="#8f6338" stroke-width="1.2"/>
              <ellipse cx="26" cy="16" rx="6" ry="2.5" fill="#2a1f1b"/>
              <!-- Peeled translucent blue tape tail -->
              <path d="M40 22 L54 27 L51 35 L38 30 Z" fill="rgba(74, 168, 255, 0.85)" stroke="#bde0ff" stroke-width="1.2"/>
            </svg>
          </div>

          <!-- Draggable 4: Dirty plates sitting ON coffee table -->
          <div class="l8-drag-item l8-plates" id="l8-plates" aria-label="Стопка грязных тарелок">
            <svg viewBox="0 0 56 46" width="50" height="40" fill="none" aria-hidden="true">
              <ellipse cx="28" cy="41" rx="21" ry="4" fill="rgba(0,0,0,0.32)"/>
              <ellipse cx="28" cy="34" rx="22" ry="6.5" fill="#c7d4e8" stroke="#8b9db8" stroke-width="1.5"/>
              <ellipse cx="28" cy="27" rx="20" ry="6" fill="#d9e4f5" stroke="#8b9db8" stroke-width="1.5"/>
              <ellipse cx="28" cy="20" rx="18" ry="5.5" fill="#eef4ff" stroke="#8b9db8" stroke-width="1.5"/>
              <circle cx="23" cy="19" r="2.8" fill="#c97a34" opacity="0.75"/>
              <circle cx="33" cy="21" r="2.2" fill="#7c9c3d" opacity="0.75"/>
            </svg>
          </div>

          <!-- Draggable 5: Red folder "Срочная работа" sitting ON coffee table -->
          <div class="l8-drag-item l8-work" id="l8-work" aria-label="Папка Срочная работа">
            <svg viewBox="0 0 70 50" width="64" height="46" fill="none" aria-hidden="true">
              <ellipse cx="35" cy="46" rx="26" ry="3.5" fill="rgba(0,0,0,0.32)"/>
              <path d="M5 10 H26 L32 16 H65 V43 H5 Z" fill="#d9384e" stroke="#ff99a8" stroke-width="1.6"/>
              <rect x="11" y="22" width="48" height="15" rx="3" fill="#fff5f6"/>
              <text x="35" y="29" text-anchor="middle" fill="#a81b2e" font-size="6" font-weight="900" font-family="sans-serif">СРОЧНАЯ</text>
              <text x="35" y="35.5" text-anchor="middle" fill="#a81b2e" font-size="6" font-weight="900" font-family="sans-serif">РАБОТА</text>
            </svg>
          </div>
        </div>
      </div>
    `;

    const counterEl = container.querySelector('#l8-counter');
    const clockBtn = container.querySelector('#l8-clock');
    const frameBtn = container.querySelector('#l8-frame');
    const catTailBtn = container.querySelector('#l8-cat-tail');
    const ficusBtn = container.querySelector('#l8-ficus');
    const basketEl = container.querySelector('#l8-basket');
    const sinkEl = container.querySelector('#l8-sink');
    const stoolEl = container.querySelector('#l8-stool');
    const trashEl = container.querySelector('#l8-trash');
    const socksEl = container.querySelector('#l8-socks');
    const blanketEl = container.querySelector('#l8-blanket');
    const blanketHintEl = container.querySelector('#l8-blanket-hint');
    const tapeEl = container.querySelector('#l8-tape');
    const platesEl = container.querySelector('#l8-plates');
    const workEl = container.querySelector('#l8-work');

    let doneCount = 0;
    let blanketDone = false;
    let winTimer = null;
    let tailHideTimer = null;
    const draggables = [];

    const onClockClick = () => {
      clockBtn.classList.remove('is-prop-hop');
      void clockBtn.offsetWidth;
      clockBtn.classList.add('is-prop-hop');
      ctx.sfx?.tick?.();
      ctx.haptic.impact('light');
      const r = clockBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 8, 'Тик-так! Не паникуй, успеваем');
    };

    const onFrameClick = () => {
      const wasCrooked = frameBtn.classList.contains('is-crooked');
      frameBtn.classList.remove('is-crooked');
      ctx.sfx?.snap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(frameBtn, { type: 'star', count: 7, spread: 38 });
      const r = frameBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 8, wasCrooked ? 'Вот теперь по фэншую!' : 'Висит идеально ровно ✨');
    };

    const onCatTailClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      catTailBtn.classList.add('is-hiding');
      if (tailHideTimer) clearTimeout(tailHideTimer);
      tailHideTimer = setTimeout(() => {
        catTailBtn.classList.remove('is-hiding');
      }, 1100);
      const r = catTailBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Я помогать не буду, у меня лапки');
    };

    const onFicusClick = () => {
      ficusBtn.classList.remove('is-prop-hop');
      void ficusBtn.offsetWidth;
      ficusBtn.classList.add('is-prop-hop');
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(ficusBtn, { type: 'sparkle', count: 7, colors: ['#ffe98a', '#5ef29d'], spread: 38 });
      const r = ficusBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Даже фикус уже нарядный');
    };

    clockBtn.addEventListener('click', onClockClick);
    frameBtn.addEventListener('click', onFrameClick);
    catTailBtn.addEventListener('click', onCatTailClick);
    ficusBtn.addEventListener('click', onFicusClick);

    const markTaskDone = (anchorEl, bubbleText, particleOpts = { type: 'star', count: 9, spread: 52 }) => {
      doneCount += 1;
      counterEl.textContent = `Порядок: ${doneCount} / 5`;
      ctx.sfx?.snap?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(anchorEl, particleOpts);
      if (bubbleText) {
        const r = anchorEl.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2, r.top, bubbleText);
      }
      if (doneCount >= 5) {
        winTimer = setTimeout(() => {
          ctx.completeLevel();
        }, 620);
      }
    };

    draggables.push(
      makeDraggable(socksEl, {
        targets: [basketEl],
        snapBack: true,
        onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
        onMove({ hitTarget }) { basketEl.classList.toggle('is-hover', Boolean(hitTarget)); },
        onEnd({ hitTarget }) {
          basketEl.classList.remove('is-hover');
          if (!hitTarget) return false;
          socksEl.classList.add('is-done');
          markTaskDone(basketEl, 'Носки спрятаны! 🧦');
          return true;
        },
      })
    );

    let swipePtr = null;
    let swipeStartX = 0;
    let swipeStartY = 0;

    const onBlanketDown = (e) => {
      if (blanketDone) return;
      e.preventDefault();
      swipePtr = e.pointerId;
      swipeStartX = e.clientX;
      swipeStartY = e.clientY;
      try { blanketEl.setPointerCapture(swipePtr); } catch { /* ignore */ }
    };

    const onBlanketMove = (e) => {
      if (blanketDone || swipePtr !== e.pointerId) return;
      const dist = Math.hypot(e.clientX - swipeStartX, e.clientY - swipeStartY);
      if (dist >= 28) {
        blanketDone = true;
        swipePtr = null;
        blanketEl.classList.add('is-folded');
        blanketHintEl.textContent = '✓';
        markTaskDone(blanketEl, 'Плед сложен! 🛋️');
      }
    };

    const onBlanketUp = (e) => {
      if (swipePtr !== e.pointerId) return;
      swipePtr = null;
    };

    blanketEl.addEventListener('pointerdown', onBlanketDown);
    blanketEl.addEventListener('pointermove', onBlanketMove);
    blanketEl.addEventListener('pointerup', onBlanketUp);
    blanketEl.addEventListener('pointercancel', onBlanketUp);

    draggables.push(
      makeDraggable(tapeEl, {
        targets: [stoolEl],
        snapBack: true,
        onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
        onMove({ hitTarget }) { stoolEl.classList.toggle('is-hover', Boolean(hitTarget)); },
        onEnd({ hitTarget }) {
          stoolEl.classList.remove('is-hover');
          if (!hitTarget) return false;
          tapeEl.classList.add('is-done');
          stoolEl.classList.add('is-fixed');
          markTaskDone(stoolEl, 'Синий скотч чинит всё! ✨');
          return true;
        },
      })
    );

    draggables.push(
      makeDraggable(platesEl, {
        targets: [sinkEl],
        snapBack: true,
        onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
        onMove({ hitTarget }) { sinkEl.classList.toggle('is-hover', Boolean(hitTarget)); },
        onEnd({ hitTarget }) {
          sinkEl.classList.remove('is-hover');
          if (!hitTarget) return false;
          platesEl.classList.add('is-done');
          markTaskDone(sinkEl, 'Посуда сияет! 🫧', {
            type: 'sparkle',
            count: 10,
            colors: ['#9be7ff', '#ffffff', '#c8f2ff'],
            spread: 56,
          });
          return true;
        },
      })
    );

    draggables.push(
      makeDraggable(workEl, {
        targets: [trashEl],
        snapBack: true,
        onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
        onMove({ hitTarget }) { trashEl.classList.toggle('is-hover', Boolean(hitTarget)); },
        onEnd({ hitTarget }) {
          trashEl.classList.remove('is-hover');
          if (!hitTarget) return false;
          workEl.classList.add('is-done');
          ctx.sfx?.merge?.();
          markTaskDone(trashEl, 'Оставляем в старом году! 🎉', {
            type: 'sparkle',
            count: 12,
            colors: ['#ffe98a', '#ff6b81', '#70e4ff', '#7cff9b'],
            spread: 64,
          });
          return true;
        },
      })
    );

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      if (tailHideTimer) clearTimeout(tailHideTimer);
      clockBtn.removeEventListener('click', onClockClick);
      frameBtn.removeEventListener('click', onFrameClick);
      catTailBtn.removeEventListener('click', onCatTailClick);
      ficusBtn.removeEventListener('click', onFicusClick);
      blanketEl.removeEventListener('pointerdown', onBlanketDown);
      blanketEl.removeEventListener('pointermove', onBlanketMove);
      blanketEl.removeEventListener('pointerup', onBlanketUp);
      blanketEl.removeEventListener('pointercancel', onBlanketUp);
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

export default level8;
