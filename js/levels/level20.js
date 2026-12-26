let cleanupFn = null;

const CORRECT_CODE = '1010';

const level20 = {
  id: 20,
  title: 'Запусти куранты',
  task: 'Часы застыли на 23:59 — подбери код от подарка, чтобы наступил Новый год',
  hint: 'Осенняя дата из четырёх цифр (ДДММ), когда "в теории нам год"',
  winText: '',

  mount(container, ctx) {
    const digits = [0, 0, 0, 0];

    container.innerHTML = `
      <div class="l7-scene l20-scene" id="l20-scene">
        <!-- Aurora & Night City Skyline (Easter Egg 2) -->
        <div class="l20-aurora" aria-hidden="true"></div>
        <button type="button" class="prop-btn l20-city-btn" id="l20-city" aria-label="Огни ночного города">
          <svg viewBox="0 0 360 110" preserveAspectRatio="none" width="100%" height="110" fill="none" aria-hidden="true">
            <path d="M0 110 V64 H28 V42 H58 V72 H82 V28 H118 V58 H148 V36 H184 V68 H214 V24 H254 V56 H286 V40 H322 V66 H360 V110 Z" fill="#08122b"/>
            <rect x="92" y="40" width="6" height="8" fill="#ffe58f" opacity="0.75"/>
            <rect x="104" y="54" width="6" height="8" fill="#ffe58f" opacity="0.55"/>
            <rect x="224" y="38" width="7" height="9" fill="#ffe58f" opacity="0.8"/>
            <rect x="238" y="54" width="7" height="9" fill="#9be7ff" opacity="0.65"/>
            <rect x="296" y="52" width="6" height="8" fill="#ffe58f" opacity="0.7"/>
          </svg>
        </button>

        <!-- Easter Egg 1: Snowy terrace railing with fairy lights -->
        <button type="button" class="prop-btn l20-railing-btn" id="l20-railing" aria-label="Заснеженные перила террасы">
          <span class="l20-rail-snow"></span>
          <span class="l20-rail-lights"></span>
        </button>

        <!-- Ornate Gilded Chimes Clock + Roman Dial + Digital Readout + Trembling Pendulum -->
        <div class="l7-clock-wrap l20-chimes-wrap" id="l7-clock-wrap" role="button" tabindex="0" aria-label="Золочёные куранты">
          <div class="l20-chimes-ring" aria-hidden="true"></div>
          <div class="l20-chimes-face">
            <svg class="l20-dial-svg" viewBox="0 0 56 56" width="46" height="46" fill="none" aria-hidden="true">
              <circle cx="28" cy="28" r="24" fill="#13224a" stroke="#f5b942" stroke-width="3.5"/>
              <text x="28" y="13" text-anchor="middle" fill="#ffe98a" font-size="7" font-weight="800">XII</text>
              <text x="45" y="30" text-anchor="middle" fill="#ffe98a" font-size="6.5" font-weight="800">III</text>
              <text x="28" y="48" text-anchor="middle" fill="#ffe98a" font-size="6.5" font-weight="800">VI</text>
              <text x="11" y="30" text-anchor="middle" fill="#ffe98a" font-size="6.5" font-weight="800">IX</text>
              <line class="l20-hand-h" x1="28" y1="28" x2="27" y2="16" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
              <line class="l20-hand-m" x1="28" y1="28" x2="24" y2="12" stroke="#ffd56b" stroke-width="2" stroke-linecap="round"/>
              <circle cx="28" cy="28" r="2.6" fill="#ffe98a"/>
            </svg>
            <div class="l7-clock" id="l7-clock" aria-live="polite">23:59</div>
          </div>
          <div class="l7-pendulum l20-pendulum" aria-hidden="true"></div>
        </div>

        <div class="lvl-bubble-slot">
          <div class="lvl-bubble" id="l7-bubble" aria-live="polite"></div>
        </div>

        <!-- Velvet-Red Luxury Gift Box with Brass Combination Lock -->
        <div class="l7-gift-box l20-gift-box" id="l7-gift-box">
          <!-- Easter Egg 3: Clickable gift box lid -->
          <button type="button" class="prop-btn l20-lid-bar" id="l20-lid" aria-label="Крышка подарка">
            <span>🎁</span>
            <span id="l7-lock-label">Подарок заперт</span>
          </button>

          <!-- Interactive 3D Flippable Gift Tag "Для Насти ❤️" -->
          <div class="l7-tag-wrap">
            <button type="button" class="l7-tag-btn" id="l7-tag-btn" aria-label="Бирка на подарке Для Насти">
              <span class="l7-tag-face l7-tag-face--front">🏷️ Для Насти ❤️</span>
              <span class="l7-tag-face l7-tag-face--back">🍁 Октябрьский день, с которого всё считается</span>
            </button>
          </div>

          <!-- Volumetric Brass Padlock with Shackle + 4 Tactile 40x40+ Wheels -->
          <div class="l20-padlock" id="l20-padlock">
            <div class="l20-shackle" id="l20-shackle" aria-hidden="true"></div>
            <div class="l7-lock-wheels l20-lock-wheels" id="l7-wheels">
              ${digits
                .map(
                  (val, idx) => `
                    <div class="l7-wheel-col" data-wheel="${idx}">
                      <button type="button" class="l7-step-btn l20-step-btn" data-dir="up" data-idx="${idx}" aria-label="Увеличить цифру ${idx + 1}">▲</button>
                      <div class="l7-digit l20-digit" data-digit-idx="${idx}" role="button" tabindex="0" aria-label="Цифра ${idx + 1}">${val}</div>
                      <button type="button" class="l7-step-btn l20-step-btn" data-dir="down" data-idx="${idx}" aria-label="Уменьшить цифру ${idx + 1}">▼</button>
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>

          <button type="button" class="btn btn--primary l7-open-btn" id="l7-open-btn">Открыть</button>
        </div>

        <div class="l7-flash" id="l7-flash" aria-hidden="true"></div>
      </div>
    `;

    const sceneEl = container.querySelector('#l20-scene');
    const clockWrap = container.querySelector('#l7-clock-wrap');
    const clockEl = container.querySelector('#l7-clock');
    const bubbleEl = container.querySelector('#l7-bubble');
    const giftBoxEl = container.querySelector('#l7-gift-box');
    const lidBtn = container.querySelector('#l20-lid');
    const tagBtn = container.querySelector('#l7-tag-btn');
    const lockLabelEl = container.querySelector('#l7-lock-label');
    const wheelsEl = container.querySelector('#l7-wheels');
    const openBtn = container.querySelector('#l7-open-btn');
    const flashEl = container.querySelector('#l7-flash');
    const cityBtn = container.querySelector('#l20-city');
    const railingBtn = container.querySelector('#l20-railing');

    let unlocked = false;
    let bubbleTimer = null;
    let transitionTimer = null;

    const showBubble = (text) => {
      bubbleEl.textContent = text;
      bubbleEl.classList.add('is-visible');
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        bubbleEl.classList.remove('is-visible');
      }, 2200);
    };

    // Easter Eggs
    const onRailingClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(railingBtn, { type: 'snow', count: 8, spread: 54 });
      const r = railingBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'До полуночи осталась секунда');
    };

    const onCityClick = () => {
      ctx.sfx?.firework?.();
      ctx.haptic.impact('light');
      const r = cityBtn.getBoundingClientRect();
      ctx.particles?.spawnAt?.(r.left + r.width * 0.65, r.top + 28, {
        type: 'sparkle',
        count: 9,
        colors: ['#ffe98a', '#ff6b81', '#70e4ff'],
        spread: 42,
      });
      ctx.showBubble?.(r.left + r.width * 0.5, r.top + 16, 'Где-то уже начали праздновать! 🎆');
    };

    const onLidClick = () => {
      if (unlocked) return;
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      giftBoxEl.classList.remove('is-shake');
      void giftBoxEl.offsetWidth;
      giftBoxEl.classList.add('is-shake');
      const r = lidBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Заперто крепко, сначала подбери код');
    };

    const onClockClick = () => {
      if (unlocked) return;
      ctx.sfx?.tick?.();
      ctx.haptic.impact('light');
      clockWrap.classList.remove('is-twitch');
      void clockWrap.offsetWidth;
      clockWrap.classList.add('is-twitch');
      const r = clockWrap.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 8, 'Куранты ждут верный код!');
    };

    const onTagClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      tagBtn.classList.toggle('is-flipped');
      ctx.particles?.spawnFromElement?.(tagBtn, {
        type: 'sparkle',
        count: 7,
        colors: ['#ff9f43', '#ffe066', '#ff6b6b'],
        spread: 44,
      });
    };

    const updateDigit = (idx, delta) => {
      if (unlocked) return;
      digits[idx] = (digits[idx] + delta + 10) % 10;
      const digitEl = wheelsEl.querySelector(`[data-digit-idx="${idx}"]`);
      if (digitEl) digitEl.textContent = String(digits[idx]);
      ctx.sfx?.tick?.();
      ctx.haptic.selection?.();
    };

    const onWheelsClick = (e) => {
      if (unlocked) return;
      const btn = e.target.closest('.l7-step-btn');
      if (btn) {
        const idx = Number(btn.dataset.idx);
        const delta = btn.dataset.dir === 'up' ? 1 : -1;
        updateDigit(idx, delta);
        return;
      }
      const digitEl = e.target.closest('.l7-digit');
      if (digitEl) {
        updateDigit(Number(digitEl.dataset.digitIdx), 1);
      }
    };

    const onOpenClick = () => {
      if (unlocked) return;
      const code = digits.join('');
      if (code !== CORRECT_CODE) {
        ctx.sfx?.error?.();
        ctx.haptic.impact('medium');
        giftBoxEl.classList.remove('is-shake');
        void giftBoxEl.offsetWidth;
        giftBoxEl.classList.add('is-shake');
        showBubble('Код не подходит — проверь бирку!');
        return;
      }

      unlocked = true;
      openBtn.disabled = true;
      ctx.haptic.success();
      ctx.sfx?.win?.();
      ctx.sfx?.firework?.();

      sceneEl.classList.add('is-unlocked');
      clockEl.textContent = '00:00';
      clockEl.classList.add('is-midnight');
      lockLabelEl.textContent = 'Подарок открыт! ✨';
      giftBoxEl.classList.add('is-opening');
      flashEl.classList.add('is-active');
      showBubble('С Новым 2027 годом! 🎉');
      ctx.particles?.spawnFromElement?.(giftBoxEl, { type: 'star', count: 14, spread: 96 });

      transitionTimer = setTimeout(() => {
        ctx.completeLevel({ skipModal: true });
      }, 1400);
    };

    railingBtn.addEventListener('click', onRailingClick);
    cityBtn.addEventListener('click', onCityClick);
    lidBtn.addEventListener('click', onLidClick);
    clockWrap.addEventListener('click', onClockClick);
    tagBtn.addEventListener('click', onTagClick);
    wheelsEl.addEventListener('click', onWheelsClick);
    openBtn.addEventListener('click', onOpenClick);

    cleanupFn = () => {
      if (bubbleTimer) clearTimeout(bubbleTimer);
      if (transitionTimer) clearTimeout(transitionTimer);
      railingBtn.removeEventListener('click', onRailingClick);
      cityBtn.removeEventListener('click', onCityClick);
      lidBtn.removeEventListener('click', onLidClick);
      clockWrap.removeEventListener('click', onClockClick);
      tagBtn.removeEventListener('click', onTagClick);
      wheelsEl.removeEventListener('click', onWheelsClick);
      openBtn.removeEventListener('click', onOpenClick);
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level20;
