let cleanupFn = null;

const COUPONS = [
  {
    id: 'syrok_adrenaline',
    icon: '🥥',
    label: 'Запас кокосовых сырков и Adrenaline',
  },
  {
    id: 'movie_games',
    icon: '🎬',
    label: 'Вечер кино / игр полностью на твой выбор',
  },
  {
    id: 'any_wish',
    icon: '✨',
    label: 'Любое одно желание без обсуждений',
  },
];

const PREDICTIONS = [
  'В этом году все важные дела закроются быстрее, чем ты ожидаешь',
  'Кокосовый сырок всегда будет в наличии с первого захода',
  'Уровень уюта стабильно держится на 6 звёздах',
  'Больше тёплых вечеров, меньше ранних подъёмов',
  'В 2027-м тебя ждёт минимум пара очень классных сюрпризов',
  'Запас удачи пополнен на весь год вперёд',
  'Все очереди и пробки будут магически рассасываться перед тобой',
  'Новый год принесёт ещё больше поводов улыбаться просто так',
];

const FIREWORK_COLORS = [
  '#ffe680',
  '#ff6b81',
  '#70e4ff',
  '#a682ff',
  '#5ef29d',
  '#ffaa5a',
];

function createFireworksEngine(canvas) {
  const ctx = canvas.getContext('2d');
  const particles = [];
  let rafId = null;
  let autoTimer = null;
  let width = 0;
  let height = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const spawnBurst = (x, y, count = 34) => {
    const baseColor = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.4 + Math.random() * 3.8;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.015,
        size: 1.8 + Math.random() * 2.4,
        color: Math.random() < 0.72 ? baseColor : '#ffffff',
      });
    }
  };

  const salvo = (bursts = 3) => {
    for (let i = 0; i < bursts; i += 1) {
      setTimeout(() => {
        const x = width * (0.18 + Math.random() * 0.64);
        const y = height * (0.12 + Math.random() * 0.36);
        spawnBurst(x, y, 42);
      }, i * 190);
    }
  };

  const tick = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.045;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(tick);
  };

  resize();
  window.addEventListener('resize', resize);
  salvo(3);
  autoTimer = setInterval(() => {
    const x = width * (0.15 + Math.random() * 0.7);
    const y = height * (0.1 + Math.random() * 0.38);
    spawnBurst(x, y, 30);
  }, 1600);
  rafId = requestAnimationFrame(tick);

  return {
    salvo,
    destroy() {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
      if (autoTimer) clearInterval(autoTimer);
    },
  };
}

const finale = {
  mount(container, ctx) {
    const initialCoupon = ctx.getSelectedCoupon ? ctx.getSelectedCoupon() : null;
    let lastPredictionIdx = -1;

    container.innerHTML = `
      <canvas class="finale-canvas" id="finale-canvas" aria-hidden="true"></canvas>

      <div class="finale-scroll">
        <header class="finale-header">
          <span class="start-badge">🎉 Куранты пробили 00:00!</span>
          <h1 class="finale-title">С Новым 2027 годом, Настя!</h1>
        </header>

        <section class="finale-card" aria-label="Новогодняя статистика">
          <div class="finale-stats">
            <span>Заначек с кокосом найдено:</span><strong>1</strong>
            <span>Кроватей из Adrenaline собрано:</span><strong>1</strong>
            <span>Скам-колёс взломано:</span><strong>1</strong>
            <span>Уровень духоты:</span><strong>0%</strong>
          </div>
        </section>

        <section class="finale-card finale-wish" aria-label="Поздравление и предсказание">
          <p class="finale-wish-text">
            Пусть 2027-й будет лёгким, тёплым и по-настоящему твоим — с классными моментами, вкусной едой и временем на нормальный отдых ✨
          </p>
          <div class="finale-prediction-area">
            <button type="button" class="btn-prediction" id="btn-prediction">
              ✨ Вытянуть предсказание на 2027
            </button>
            <p class="finale-prediction-text" id="finale-prediction-text" aria-live="polite"></p>
          </div>
        </section>

        <section class="finale-card" aria-label="Выбор новогоднего купона">
          <h2 class="finale-coupons-title">Выбери новогодний купон</h2>
          <div class="finale-coupons" id="finale-coupons">
            ${COUPONS.map(
              (c) => `
                <button
                  type="button"
                  class="coupon-ticket${initialCoupon === c.id ? ' is-active' : ''}"
                  data-coupon-id="${c.id}"
                  aria-pressed="${initialCoupon === c.id ? 'true' : 'false'}"
                >
                  <span class="coupon-ticket__icon" aria-hidden="true">${c.icon}</span>
                  <span class="coupon-ticket__label">${c.label}</span>
                  <span class="coupon-ticket__stamp">Активирован</span>
                </button>
              `
            ).join('')}
          </div>
        </section>

        <div class="finale-footer">
          <button type="button" class="btn btn--ghost finale-replay-btn" id="btn-finale-replay">Сыграть ещё раз</button>
        </div>
      </div>
    `;

    const canvas = container.querySelector('#finale-canvas');
    const predictionBtn = container.querySelector('#btn-prediction');
    const predictionTextEl = container.querySelector('#finale-prediction-text');
    const couponsWrap = container.querySelector('#finale-coupons');
    const replayBtn = container.querySelector('#btn-finale-replay');
    const fireworks = createFireworksEngine(canvas);

    const onPredictionClick = () => {
      let nextIdx = Math.floor(Math.random() * PREDICTIONS.length);
      if (nextIdx === lastPredictionIdx) {
        nextIdx = (nextIdx + 1) % PREDICTIONS.length;
      }
      lastPredictionIdx = nextIdx;

      predictionTextEl.textContent = `«${PREDICTIONS[nextIdx]}»`;
      predictionTextEl.classList.remove('is-shown');
      void predictionTextEl.offsetWidth;
      predictionTextEl.classList.add('is-shown');

      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      ctx.particles?.spawnFromElement?.(predictionBtn, { type: 'sparkle', count: 8, spread: 48 });
    };

    const onCouponClick = (e) => {
      const btn = e.target.closest('.coupon-ticket');
      if (!btn) return;
      const id = btn.dataset.couponId;
      if (!id) return;

      couponsWrap.querySelectorAll('.coupon-ticket').forEach((ticket) => {
        const active = ticket === btn;
        ticket.classList.toggle('is-active', active);
        ticket.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (ctx.saveCoupon) {
        ctx.saveCoupon(id);
      }
      ctx.haptic.success();
      ctx.sfx?.firework?.();
      ctx.particles?.spawnFromElement?.(btn, { type: 'star', count: 10, spread: 58 });
      fireworks.salvo(4);
    };

    const onReplay = () => {
      if (ctx.replay) ctx.replay();
    };

    predictionBtn.addEventListener('click', onPredictionClick);
    couponsWrap.addEventListener('click', onCouponClick);
    replayBtn.addEventListener('click', onReplay);

    cleanupFn = () => {
      fireworks.destroy();
      predictionBtn.removeEventListener('click', onPredictionClick);
      couponsWrap.removeEventListener('click', onCouponClick);
      replayBtn.removeEventListener('click', onReplay);
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default finale;
