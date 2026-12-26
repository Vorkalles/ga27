let cleanupFn = null;

const CORRECT_CODE = '1010';

const level7 = {
  id: 7,
  title: 'Запусти куранты',
  task: 'Часы застыли на 23:59 — подбери код от подарка, чтобы наступил Новый год',
  hint: 'Осенняя дата из четырёх цифр (ДДММ), когда "в теории нам год"',
  winText: '',

  mount(container, ctx) {
    const digits = [0, 0, 0, 0];

    container.innerHTML = `
      <div class="l7-scene">
        <!-- Night city skyline silhouette -->
        <svg class="l7-city-bg" viewBox="0 0 360 110" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path d="M0 110 V64 H28 V42 H58 V72 H82 V28 H118 V58 H148 V36 H184 V68 H214 V24 H254 V56 H286 V40 H322 V66 H360 V110 Z" fill="#08122b"/>
          <rect x="92" y="40" width="6" height="8" fill="#ffe58f" opacity="0.65"/>
          <rect x="104" y="54" width="6" height="8" fill="#ffe58f" opacity="0.5"/>
          <rect x="224" y="38" width="7" height="9" fill="#ffe58f" opacity="0.7"/>
          <rect x="238" y="54" width="7" height="9" fill="#9be7ff" opacity="0.55"/>
          <rect x="296" y="52" width="6" height="8" fill="#ffe58f" opacity="0.6"/>
        </svg>

        <!-- Ornate clock with frozen pendulum -->
        <div class="l7-clock-wrap" id="l7-clock-wrap" role="button" tabindex="0" aria-label="Застывшие куранты">
          <div class="l7-clock" id="l7-clock" aria-live="polite">23:59</div>
          <div class="l7-pendulum" aria-hidden="true"></div>
        </div>

        <div class="lvl-bubble-slot">
          <div class="lvl-bubble" id="l7-bubble" aria-live="polite"></div>
        </div>

        <div class="l7-gift-box" id="l7-gift-box">
          <!-- Flippable gift tag on the ribbon -->
          <div class="l7-tag-wrap">
            <button type="button" class="l7-tag-btn" id="l7-tag-btn" aria-label="Бирка на подарке Для Насти">
              <span class="l7-tag-face l7-tag-face--front">🏷️ Для Насти ❤️</span>
              <span class="l7-tag-face l7-tag-face--back">🍁 Октябрьский день, с которого всё считается</span>
            </button>
          </div>

          <div class="l7-gift-lid">
            <span aria-hidden="true">🎁</span>
            <span id="l7-lock-label">Кодовый замок</span>
          </div>

          <div class="l7-lock-wheels" id="l7-wheels">
            ${digits
              .map(
                (val, idx) => `
                  <div class="l7-wheel-col" data-wheel="${idx}">
                    <button type="button" class="l7-step-btn" data-dir="up" data-idx="${idx}" aria-label="Увеличить цифру ${idx + 1}">▲</button>
                    <div class="l7-digit" data-digit-idx="${idx}" role="button" tabindex="0" aria-label="Цифра ${idx + 1}">${val}</div>
                    <button type="button" class="l7-step-btn" data-dir="down" data-idx="${idx}" aria-label="Уменьшить цифру ${idx + 1}">▼</button>
                  </div>
                `
              )
              .join('')}
          </div>

          <button type="button" class="btn btn--primary l7-open-btn" id="l7-open-btn">Открыть</button>
        </div>

        <div class="l7-flash" id="l7-flash" aria-hidden="true"></div>
      </div>
    `;

    const clockWrap = container.querySelector('#l7-clock-wrap');
    const clockEl = container.querySelector('#l7-clock');
    const bubbleEl = container.querySelector('#l7-bubble');
    const giftBoxEl = container.querySelector('#l7-gift-box');
    const tagBtn = container.querySelector('#l7-tag-btn');
    const lockLabelEl = container.querySelector('#l7-lock-label');
    const wheelsEl = container.querySelector('#l7-wheels');
    const openBtn = container.querySelector('#l7-open-btn');
    const flashEl = container.querySelector('#l7-flash');

    let unlocked = false;
    let bubbleTimer = null;
    let transitionTimer = null;

    const showBubble = (text) => {
      bubbleEl.textContent = text;
      bubbleEl.classList.add('is-visible');
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        bubbleEl.classList.remove('is-visible');
      }, 2000);
    };

    const onClockClick = () => {
      if (unlocked) return;
      ctx.sfx?.tick?.();
      ctx.haptic.impact('light');
      clockWrap.classList.remove('is-twitch');
      void clockWrap.offsetWidth;
      clockWrap.classList.add('is-twitch');
      const r = clockWrap.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.bottom + 10, 'Куранты ждут код!');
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
        showBubble('Не подходит');
        return;
      }

      unlocked = true;
      openBtn.disabled = true;
      ctx.haptic.success();
      ctx.sfx?.firework?.();

      clockEl.textContent = '00:00';
      clockEl.classList.add('is-midnight');
      lockLabelEl.textContent = 'Подарок открыт! ✨';
      giftBoxEl.classList.add('is-opening');
      flashEl.classList.add('is-active');
      showBubble('С Новым годом! 🎉');
      ctx.particles?.spawnFromElement?.(giftBoxEl, { type: 'star', count: 14, spread: 90 });

      transitionTimer = setTimeout(() => {
        ctx.completeLevel({ skipModal: true });
      }, 1200);
    };

    clockWrap.addEventListener('click', onClockClick);
    tagBtn.addEventListener('click', onTagClick);
    wheelsEl.addEventListener('click', onWheelsClick);
    openBtn.addEventListener('click', onOpenClick);

    cleanupFn = () => {
      if (bubbleTimer) clearTimeout(bubbleTimer);
      if (transitionTimer) clearTimeout(transitionTimer);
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

export default level7;
