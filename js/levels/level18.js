import { makeDraggable } from '../drag.js';

let cleanupFn = null;

const level18 = {
  id: 18,
  title: 'Доставка подарков через пропасть',
  task: 'Помоги саням перебраться на другую крышу!',
  hint: 'Доски короткие, нужно что-то длинное и крепкое. Например… сам заголовок задания наверху!',
  winText: 'Кто сказал, что интерфейс нельзя использовать как мост? Подарки доставлены!',

  mount(container, ctx) {
    const taskBannerEl = ctx.taskEl.closest('#task-banner') || ctx.taskEl.parentElement;

    container.innerHTML = `
      <div class="l18-scene" id="l18-scene">
        <!-- Night sky with aurora, crescent moon, stars & distant skyline (top 0-46%) + deep night street chasm -->
        <div class="l18-aurora" aria-hidden="true"></div>
        <svg class="l18-sky-bg" viewBox="0 0 360 480" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <!-- Twinkling stars -->
          <circle cx="44" cy="36" r="1.6" fill="#fff"/>
          <circle cx="96" cy="22" r="1.3" fill="#cfeaff"/>
          <circle cx="152" cy="48" r="1.8" fill="#fff6c7"/>
          <circle cx="222" cy="28" r="1.4" fill="#fff"/>
          <circle cx="316" cy="52" r="1.5" fill="#cfeaff"/>
          <circle cx="274" cy="96" r="1.3" fill="#fff"/>
          <circle cx="64" cy="108" r="1.4" fill="#fff6c7"/>
          <!-- Glowing crescent moon -->
          <path d="M294 26 A22 22 0 1 0 318 60 A17 17 0 1 1 294 26 Z" fill="#fff2b2" opacity="0.92"/>
          <!-- Distant city skyline in upper-middle -->
          <path d="M0 218 V166 H34 V146 H72 V174 H114 V140 H156 V178 H198 V152 H242 V172 H286 V142 H328 V164 H360 V218 Z" fill="#0d1c3d" opacity="0.88"/>
          <rect x="44" y="156" width="5" height="7" fill="#ffe58f" opacity="0.65"/>
          <rect x="55" y="156" width="5" height="7" fill="#ffe58f" opacity="0.45"/>
          <rect x="124" y="150" width="5" height="7" fill="#9be7ff" opacity="0.55"/>
          <rect x="208" y="162" width="5" height="7" fill="#ffe58f" opacity="0.6"/>
          <rect x="296" y="152" width="5" height="7" fill="#ffe58f" opacity="0.7"/>
          <!-- Deep night street chasm below roofs with tiny distant windows -->
          <path d="M98 480 V308 H134 V282 H166 V318 H196 V292 H232 V324 H264 V480 Z" fill="#071024"/>
          <rect x="142" y="294" width="4" height="6" fill="#ffe58f" opacity="0.75"/>
          <rect x="152" y="294" width="4" height="6" fill="#ffe58f" opacity="0.45"/>
          <rect x="142" y="308" width="4" height="6" fill="#9be7ff" opacity="0.55"/>
          <rect x="204" y="302" width="4" height="6" fill="#ffe58f" opacity="0.7"/>
          <rect x="216" y="314" width="4" height="6" fill="#ffe58f" opacity="0.5"/>
          <rect x="174" y="330" width="4" height="6" fill="#9be7ff" opacity="0.6"/>
          <!-- Soft animated wind wisps blowing through the chasm -->
          <path class="l18-wind" d="M116 254 Q168 238 214 252 T252 246" stroke="#bcebff" stroke-width="2" stroke-linecap="round" opacity="0.34"/>
          <path class="l18-wind" d="M126 306 Q178 294 234 308" stroke="#bcebff" stroke-width="1.8" stroke-linecap="round" opacity="0.26" style="animation-delay:0.9s"/>
          <path class="l18-wind" d="M132 356 Q180 346 226 358" stroke="#bcebff" stroke-width="1.6" stroke-linecap="round" opacity="0.22" style="animation-delay:1.6s"/>
        </svg>

        <!-- 2.5D Tall Snowy Night Rooftops (top 44-86%) -->
        <div class="l18-rooftops">
          <!-- Left tall house with weathervane, large red-gold gift sleigh & brick/shingle facade -->
          <div class="l18-roof l18-roof--left">
            <!-- Easter Egg 4: Spinning weathervane -->
            <button type="button" class="prop-btn l18-vane-btn" id="l18-vane" aria-label="Флюгер на левой крыше">
              <svg viewBox="0 0 36 42" width="32" height="38" fill="none" aria-hidden="true">
                <line x1="18" y1="8" x2="18" y2="40" stroke="#98a9c7" stroke-width="2.6"/>
                <path class="l18-vane-arrow" d="M4 13 H32 M25 8 L32 13 L25 18" stroke="#ffd56b" stroke-width="2.5" stroke-linecap="round"/>
              </svg>
            </button>

            <!-- Large detailed red-gold sleigh + Easter Egg 3 (clickable SVG gift pile inside sleigh) -->
            <div class="l18-sleigh" id="l18-sleigh" aria-label="Новогодние сани с подарками">
              <button type="button" class="prop-btn l18-gifts-pile" id="l18-gifts" aria-label="Подарки в санях">
                <svg viewBox="0 0 54 32" width="52" height="30" fill="none" aria-hidden="true">
                  <rect x="4" y="10" width="22" height="19" rx="3" fill="#22a866" stroke="#8ff0be" stroke-width="1.2"/>
                  <rect x="13" y="10" width="4.5" height="19" fill="#ffd56b"/>
                  <rect x="24" y="6" width="24" height="23" rx="3" fill="#3a86ff" stroke="#a6cbff" stroke-width="1.2"/>
                  <rect x="33.5" y="6" width="5" height="23" fill="#ff5e7e"/>
                  <path d="M36 6 C31 1 28 5 34 6 M36 6 C41 1 44 5 38 6" stroke="#ff5e7e" stroke-width="2" fill="none"/>
                </svg>
              </button>
              <svg viewBox="0 0 92 48" width="88" height="46" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="l18SleighBody" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#e33650"/>
                    <stop offset="100%" stop-color="#9e192e"/>
                  </linearGradient>
                </defs>
                <path d="M8 35 Q20 45 76 42 C84 42 89 35 84 29" stroke="#ffd56b" stroke-width="3.8" stroke-linecap="round" fill="none"/>
                <path d="M16 16 H68 C76 16 78 32 65 35 H18 C11 35 11 16 16 16 Z" fill="url(#l18SleighBody)" stroke="#ffe599" stroke-width="2"/>
                <path d="M22 25 H64" stroke="#ffd56b" stroke-width="1.6" stroke-dasharray="6 4" opacity="0.8"/>
                <line x1="28" y1="35" x2="28" y2="42" stroke="#ffd56b" stroke-width="2.8"/>
                <line x1="58" y1="35" x2="58" y2="42" stroke="#ffd56b" stroke-width="2.8"/>
              </svg>
            </div>

            <div class="l18-roof-snow"></div>
            <div class="l18-building l18-building--left">
              <div class="l18-facade-win" aria-hidden="true"></div>
            </div>
          </div>

          <!-- Invisible magnetic chasm drop zone (NO dashed box & NO "Пропасть" text!) -->
          <div class="l18-gap" id="l18-gap" aria-label="Пространство между крышами"></div>

          <!-- Right tall house with smoking brick chimney, warm dormer window & finish pennant -->
          <div class="l18-roof l18-roof--right">
            <div class="l18-finish-pennant" aria-hidden="true">
              <svg viewBox="0 0 38 40" width="34" height="36" fill="none">
                <line x1="8" y1="4" x2="8" y2="38" stroke="#ffd56b" stroke-width="2.6" stroke-linecap="round"/>
                <polygon points="9,6 35,13 9,22" fill="#d9384e" stroke="#ffe599" stroke-width="1.2"/>
                <circle cx="18" cy="14" r="3" fill="#ffe599"/>
              </svg>
            </div>

            <!-- Easter Egg 1: Smoking brick chimney -->
            <button type="button" class="prop-btn l18-chimney-btn" id="l18-chimney" aria-label="Кирпичная труба справа">
              <svg viewBox="0 0 42 54" width="38" height="48" fill="none" aria-hidden="true">
                <circle class="l18-smoke" cx="21" cy="9" r="6" fill="#d9e8f8" opacity="0.65"/>
                <circle class="l18-smoke" cx="27" cy="4" r="4" fill="#e6f2ff" opacity="0.45" style="animation-delay:0.6s"/>
                <rect x="7" y="18" width="28" height="34" rx="2" fill="#823b32" stroke="#b56459" stroke-width="1.5"/>
                <path d="M7 28 H35 M7 38 H35 M21 18 V28 M15 28 V38 M27 38 V52" stroke="#52211b" stroke-width="1.2" opacity="0.7"/>
                <rect x="4" y="14" width="34" height="6" rx="3" fill="#eef7ff"/>
              </svg>
            </button>

            <div class="l18-roof-snow"></div>
            <div class="l18-building l18-building--right">
              <!-- Easter Egg 2: Warm-lit dormer window -->
              <button type="button" class="prop-btn l18-window-btn" id="l18-window" aria-label="Тёплое мансардное окно">
                <span class="l18-win-pane"></span>
              </button>
            </div>
          </div>
        </div>

        <!-- Two realistic short wooden planks (pure SVG with wood grain & nails, NO text!) resting on snowy parapet -->
        <div class="l18-planks" aria-label="Короткие деревянные доски">
          <div class="l18-plank" data-plank="0" aria-label="Короткая деревянная доска 1">
            <svg viewBox="0 0 96 28" width="92" height="26" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="l18Wood1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#c98953"/>
                  <stop offset="55%" stop-color="#9c6030"/>
                  <stop offset="100%" stop-color="#6e401d"/>
                </linearGradient>
              </defs>
              <rect x="2" y="3" width="92" height="22" rx="4" fill="url(#l18Wood1)" stroke="#e0a670" stroke-width="1.4"/>
              <path d="M14 9 Q48 7 82 11 M18 18 Q52 20 84 16" stroke="#5c3315" stroke-width="1.3" opacity="0.55" fill="none"/>
              <circle cx="11" cy="14" r="2.4" fill="#cfd8e6" stroke="#475569" stroke-width="1"/>
              <circle cx="85" cy="14" r="2.4" fill="#cfd8e6" stroke="#475569" stroke-width="1"/>
            </svg>
          </div>
          <div class="l18-plank" data-plank="1" aria-label="Короткая деревянная доска 2">
            <svg viewBox="0 0 96 28" width="92" height="26" fill="none" aria-hidden="true">
              <rect x="2" y="3" width="92" height="22" rx="4" fill="url(#l18Wood1)" stroke="#e0a670" stroke-width="1.4"/>
              <path d="M12 11 Q46 14 82 9 M16 19 Q50 17 84 20" stroke="#5c3315" stroke-width="1.3" opacity="0.55" fill="none"/>
              <circle cx="11" cy="14" r="2.4" fill="#cfd8e6" stroke="#475569" stroke-width="1"/>
              <circle cx="85" cy="14" r="2.4" fill="#cfd8e6" stroke="#475569" stroke-width="1"/>
            </svg>
          </div>
        </div>

        <!-- Compact centered Go button (width ~58%, height 44px, bottom 12px) -->
        <button type="button" class="btn btn--primary l18-go-btn" id="l18-go-btn">Поехали!</button>
      </div>
    `;

    const sceneEl = container.querySelector('#l18-scene');
    const gapEl = container.querySelector('#l18-gap');
    const sleighEl = container.querySelector('#l18-sleigh');
    const goBtn = container.querySelector('#l18-go-btn');
    const chimneyBtn = container.querySelector('#l18-chimney');
    const windowBtn = container.querySelector('#l18-window');
    const giftsBtn = container.querySelector('#l18-gifts');
    const vaneBtn = container.querySelector('#l18-vane');
    const plankEls = Array.from(container.querySelectorAll('.l18-plank'));

    let bridgeReady = false;
    let won = false;
    let winTimer = null;
    let autoLaunchTimer = null;
    const respawnTimers = [];
    const draggables = [];

    const bounce = (el) => {
      el.classList.remove('is-prop-hop');
      void el.offsetWidth;
      el.classList.add('is-prop-hop');
    };

    // 4 Easter Eggs
    const onChimneyClick = () => {
      bounce(chimneyBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(chimneyBtn, { type: 'snow', count: 7, colors: ['#e8f2fc', '#ffffff'], spread: 38 });
      const r = chimneyBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 24, r.top, 'Камин топится, подарки уже ждут');
    };

    const onWindowClick = () => {
      windowBtn.classList.remove('is-flicker');
      void windowBtn.offsetWidth;
      windowBtn.classList.add('is-flicker');
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = windowBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 - 20, r.top, 'Кто-то не спит в ожидании курантов');
    };

    const onGiftsClick = () => {
      bounce(giftsBtn);
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(giftsBtn, { type: 'sparkle', count: 6, spread: 34 });
      const r = giftsBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.top, 'Привязаны намертво, не растеряем');
    };

    const onVaneClick = () => {
      vaneBtn.classList.remove('is-spin');
      void vaneBtn.offsetWidth;
      vaneBtn.classList.add('is-spin');
      ctx.sfx?.tick?.();
      ctx.haptic.impact('light');
      const r = vaneBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2 + 24, r.top, 'Ветер попутный, осталось навести мост');
    };

    chimneyBtn.addEventListener('click', onChimneyClick);
    windowBtn.addEventListener('click', onWindowClick);
    giftsBtn.addEventListener('click', onGiftsClick);
    vaneBtn.addEventListener('click', onVaneClick);

    const launchSleigh = () => {
      if (won) return;
      if (!bridgeReady) {
        ctx.sfx?.error?.();
        ctx.haptic.impact('light');
        const r = sleighEl.getBoundingClientRect();
        ctx.showBubble?.(r.left + r.width / 2 + 24, r.top, 'Впереди пропасть — нужен длинный мост!');
        return;
      }

      won = true;
      goBtn.disabled = true;
      sceneEl.classList.add('is-driving');
      ctx.sfx?.merge?.();
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(sleighEl, { type: 'star', count: 14, spread: 72 });

      winTimer = setTimeout(() => {
        ctx.completeLevel();
      }, 950);
    };

    goBtn.addEventListener('click', launchSleigh);

    // Decoy short planks tumble into the chasm & cleanly respawn after 1s (no softlock!)
    plankEls.forEach((plankEl) => {
      const d = makeDraggable(plankEl, {
        targets: [gapEl],
        snapBack: true,
        onStart() { ctx.sfx?.drag?.(); ctx.haptic.impact('light'); },
        onEnd({ hitTarget, reset }) {
          if (!hitTarget || won) return false;
          plankEl.classList.add('is-fallen');
          d.setDisabled(true);
          ctx.sfx?.error?.();
          ctx.haptic.impact('light');
          const r = gapEl.getBoundingClientRect();
          ctx.showBubble?.(r.left + r.width / 2, r.top + 20, 'Слишком короткая!');

          const t = setTimeout(() => {
            plankEl.classList.remove('is-fallen');
            reset(false);
            d.setDisabled(false);
          }, 1050);
          respawnTimers.push(t);
          return true;
        },
      });
      draggables.push(d);
    });

    // Main Brain Puzzle Trick: #task-banner itself is draggable as the sturdy bridge!
    let bannerDrag = null;
    if (taskBannerEl) {
      taskBannerEl.classList.add('l18-draggable-banner');
      bannerDrag = makeDraggable(taskBannerEl, {
        targets: [gapEl],
        snapBack: false,
        onStart() {
          ctx.sfx?.drag?.();
          ctx.haptic.impact('light');
        },
        onMove({ hitTarget }) {
          gapEl.classList.toggle('is-hover', Boolean(hitTarget));
        },
        onEnd({ hitTarget }) {
          gapEl.classList.remove('is-hover');
          if (!hitTarget || bridgeReady) return true;

          bridgeReady = true;
          bannerDrag.setDisabled(true);

          // Align banner cleanly right across the top roof edge of the gap
          const bannerRect = taskBannerEl.getBoundingClientRect();
          const gapRect = gapEl.getBoundingClientRect();
          const currentDx = bannerRect.left - (gapRect.left + gapRect.width / 2 - bannerRect.width / 2);
          const currentDy = bannerRect.top - (gapRect.top - 6);
          const style = window.getComputedStyle(taskBannerEl);
          const matrix = new DOMMatrixReadOnly(style.transform === 'none' ? '' : style.transform);
          bannerDrag.setPosition(matrix.m41 - currentDx, matrix.m42 - currentDy, true);

          taskBannerEl.classList.add('l18-banner-bridge');
          gapEl.classList.add('is-bridged');
          goBtn.classList.add('is-pulse-go');
          ctx.sfx?.snap?.();
          ctx.haptic.impact('medium');
          ctx.particles?.spawnFromElement?.(gapEl, { type: 'star', count: 12, spread: 64 });
          ctx.showBubble?.(gapRect.left + gapRect.width / 2, gapRect.top - 12, 'Мост готов! ✨');

          autoLaunchTimer = setTimeout(() => {
            if (!won) launchSleigh();
          }, 520);
          return true;
        },
      });
      draggables.push(bannerDrag);
    }

    cleanupFn = () => {
      if (winTimer) clearTimeout(winTimer);
      if (autoLaunchTimer) clearTimeout(autoLaunchTimer);
      respawnTimers.forEach((t) => clearTimeout(t));
      chimneyBtn.removeEventListener('click', onChimneyClick);
      windowBtn.removeEventListener('click', onWindowClick);
      giftsBtn.removeEventListener('click', onGiftsClick);
      vaneBtn.removeEventListener('click', onVaneClick);
      goBtn.removeEventListener('click', launchSleigh);
      draggables.forEach((d) => d.destroy());
      if (taskBannerEl) {
        taskBannerEl.classList.remove('l18-draggable-banner', 'l18-banner-bridge', 'is-dragging');
        taskBannerEl.style.transform = '';
        taskBannerEl.style.transition = '';
        taskBannerEl.style.zIndex = '';
      }
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level18;
