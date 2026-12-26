let cleanupFn = null;

function drawFrostLayer(ctx2d, width, height) {
  ctx2d.globalCompositeOperation = 'source-over';
  ctx2d.clearRect(0, 0, width, height);

  const grad = ctx2d.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, 'rgba(232, 245, 255, 0.94)');
  grad.addColorStop(0.5, 'rgba(208, 232, 252, 0.92)');
  grad.addColorStop(1, 'rgba(226, 242, 255, 0.95)');
  ctx2d.fillStyle = grad;
  ctx2d.fillRect(0, 0, width, height);

  ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx2d.lineWidth = 1.4;
  for (let i = 0; i < 16; i += 1) {
    const cx = (((i * 73) % 92) + 4) * (width / 100);
    const cy = (((i * 47) % 88) + 6) * (height / 100);
    const r = 10 + (i % 4) * 5;
    for (let a = 0; a < 6; a += 1) {
      const angle = (a * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
      ctx2d.stroke();
    }
  }

  const vignette = ctx2d.createRadialGradient(
    width * 0.5,
    height * 0.5,
    Math.min(width, height) * 0.18,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.72
  );
  vignette.addColorStop(0, 'rgba(255, 255, 255, 0)');
  vignette.addColorStop(1, 'rgba(182, 218, 250, 0.45)');
  ctx2d.fillStyle = vignette;
  ctx2d.fillRect(0, 0, width, height);
}

const level1 = {
  id: 1,
  title: 'Окно в Новом Уренгое',
  task: 'Слишком холодно — впусти Новый год!',
  hint: 'Окно промёрзло насквозь. Потри экран пальцем, чтобы стереть иней',
  winText: 'Север побеждён. Батарейка на 100%, погнали дальше',

  mount(container, ctx) {
    container.innerHTML = `
      <div class="l1-scene">
        <div class="l1-window-box" id="l1-window-box">
          <div class="l1-aurora" aria-hidden="true"></div>

          <!-- Snowy northern village silhouette behind glass -->
          <svg class="l1-village-bg" viewBox="0 0 320 92" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M0 78 Q80 62 160 76 T320 72 L320 92 L0 92 Z" fill="#d9eeff" opacity="0.28"/>
            <rect x="18" y="42" width="38" height="36" fill="#13254a"/>
            <polygon points="14,44 37,24 60,44" fill="#1b3566"/>
            <rect x="26" y="52" width="8" height="9" rx="1" fill="#ffe58f" opacity="0.9"/>
            <rect x="40" y="52" width="8" height="9" rx="1" fill="#ffe58f" opacity="0.7"/>
            <rect x="256" y="46" width="44" height="34" fill="#13254a"/>
            <polygon points="252,48 278,28 304,48" fill="#1b3566"/>
            <rect x="266" y="56" width="9" height="9" rx="1" fill="#ffe58f" opacity="0.85"/>
            <rect x="282" y="56" width="9" height="9" rx="1" fill="#ffae52" opacity="0.8"/>
          </svg>

          <div class="l1-cozy-badge">★ Уют: 6 звёзд</div>

          <div class="l1-tree-wrap">
            <svg class="l1-tree-svg" viewBox="0 0 240 265" fill="none" aria-label="Новогодняя ёлка">
              <defs>
                <linearGradient id="l1Gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#fff2ad"/>
                  <stop offset="100%" stop-color="#f2a93b"/>
                </linearGradient>
                <radialGradient id="l1StarGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="rgba(255,232,140,0.75)"/>
                  <stop offset="100%" stop-color="rgba(255,232,140,0)"/>
                </radialGradient>
              </defs>
              <circle cx="34" cy="40" r="2.5" fill="#fff" opacity="0.85"/>
              <circle cx="204" cy="54" r="3" fill="#ffe799" opacity="0.9"/>
              <ellipse cx="120" cy="244" rx="86" ry="15" fill="#dceeff" opacity="0.9"/>
              <rect x="108" y="210" width="24" height="34" rx="5" fill="#704527"/>
              <polygon points="120,44 68,114 172,114" fill="#1e8056"/>
              <polygon points="120,80 54,162 186,162" fill="#186b47"/>
              <polygon points="120,120 40,216 200,216" fill="#135739"/>
              <path d="M76 110 Q120 128 164 110" stroke="#ffd56b" stroke-width="3.5" stroke-linecap="round" fill="none"/>
              <path d="M62 158 Q120 178 178 158" stroke="#ffd56b" stroke-width="3.5" stroke-linecap="round" fill="none"/>
              <path d="M50 206 Q120 228 190 206" stroke="#ffd56b" stroke-width="3.5" stroke-linecap="round" fill="none"/>
              <circle cx="102" cy="94" r="7" fill="#ff5e6c"/>
              <circle cx="138" cy="106" r="6.5" fill="#6ee2ff"/>
              <circle cx="92" cy="144" r="7.5" fill="#ffa94d"/>
              <circle cx="144" cy="148" r="7.5" fill="#ff5e6c"/>
              <circle cx="118" cy="172" r="7" fill="#ffe066"/>
              <circle cx="78" cy="192" r="7.5" fill="#6ee2ff"/>
              <circle cx="156" cy="194" r="8" fill="#ffa94d"/>
              <circle cx="120" cy="34" r="28" fill="url(#l1StarGlow)"/>
              <polygon points="120,12 126.2,26.5 142,27.8 129.8,37.8 133.6,53 120,44.8 106.4,53 110.2,37.8 98,27.8 113.8,26.5" fill="url(#l1Gold)"/>
            </svg>
          </div>

          <div class="l1-action-wrap">
            <button type="button" class="l1-celebrate-btn" id="l1-btn-win">Впустить праздник!</button>
          </div>

          <div class="l1-frost-meter" id="l1-meter">❄️ Иней: 100%</div>
          <canvas class="l1-frost-canvas" id="l1-canvas" aria-label="Замёрзшее стекло — сотри иней пальцем"></canvas>
        </div>

        <!-- Wooden windowsill with interactive cocoa mug & thermometer -->
        <div class="l1-sill">
          <button type="button" class="prop-btn l1-cocoa-btn" id="l1-cocoa" aria-label="Кружка горячего какао">
            <svg viewBox="0 0 58 62" width="52" height="56" fill="none" aria-hidden="true">
              <path class="l1-steam" d="M20 18 C17 12 24 9 21 3" stroke="#fff3d6" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>
              <path class="l1-steam" d="M31 17 C28 11 35 8 32 2" stroke="#fff3d6" stroke-width="2.4" stroke-linecap="round" opacity="0.7" style="animation-delay:0.6s"/>
              <path d="M42 29 C51 29 52 44 42 44" stroke="#d94558" stroke-width="4.5" stroke-linecap="round" fill="none"/>
              <rect x="10" y="22" width="33" height="32" rx="7" fill="#d94558" stroke="#ff9aa8" stroke-width="1.5"/>
              <ellipse cx="26.5" cy="24" rx="14" ry="4" fill="#5e321a"/>
              <circle cx="23" cy="24" r="2.2" fill="#fff6e6"/>
              <circle cx="30" cy="24.5" r="2" fill="#fff6e6"/>
              <path d="M18 37 L21 34 L24 37 L27 34 L30 37 L33 34" stroke="#ffe599" stroke-width="2" stroke-linecap="round" fill="none"/>
            </svg>
          </button>

          <button type="button" class="prop-btn l1-thermo-btn" id="l1-thermo" aria-label="Термометр за окном">
            <span aria-hidden="true">🌡️</span>
            <span id="l1-temp-val">-42°C</span>
          </button>
        </div>
      </div>
    `;

    const windowBox = container.querySelector('#l1-window-box');
    const canvas = container.querySelector('#l1-canvas');
    const meterEl = container.querySelector('#l1-meter');
    const winBtn = container.querySelector('#l1-btn-win');
    const cocoaBtn = container.querySelector('#l1-cocoa');
    const thermoBtn = container.querySelector('#l1-thermo');
    const tempValEl = container.querySelector('#l1-temp-val');
    const ctx2d = canvas.getContext('2d', { willReadFrequently: true });

    let cleared = false;
    let activePointerId = null;
    let lastPt = null;
    let lastCheckTime = 0;
    let lastSnowTime = 0;
    let lastHapticBucket = 0;
    let rafInitId = null;

    const setupCanvas = () => {
      const rect = windowBox.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      if (width <= 2 || height <= 2) {
        rafInitId = requestAnimationFrame(setupCanvas);
        return;
      }
      canvas.width = width;
      canvas.height = height;
      drawFrostLayer(ctx2d, width, height);
    };

    setupCanvas();

    const getCanvasPoint = (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / Math.max(1, rect.width);
      const scaleY = canvas.height / Math.max(1, rect.height);
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      };
    };

    const eraseAt = (x, y) => {
      const radius = Math.max(30, Math.min(44, canvas.width * 0.1));
      ctx2d.save();
      ctx2d.globalCompositeOperation = 'destination-out';
      const brush = ctx2d.createRadialGradient(x, y, radius * 0.35, x, y, radius);
      brush.addColorStop(0, 'rgba(0, 0, 0, 1)');
      brush.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx2d.fillStyle = brush;
      ctx2d.beginPath();
      ctx2d.arc(x, y, radius, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    };

    const eraseSegment = (from, to) => {
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const steps = Math.max(1, Math.ceil(dist / 10));
      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        eraseAt(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t);
      }
    };

    const maybeSpawnSnow = (clientX, clientY) => {
      const now = performance.now();
      if (now - lastSnowTime < 150) return;
      lastSnowTime = now;
      ctx.particles?.spawnAt?.(clientX, clientY, {
        type: 'snow',
        count: 5,
        spread: 34,
        duration: 560,
        scale: 0.85,
      });
    };

    const checkClearedPercent = (force = false) => {
      if (cleared) return;
      const now = performance.now();
      if (!force && now - lastCheckTime < 130) return;
      lastCheckTime = now;

      const { width, height } = canvas;
      if (width <= 1 || height <= 1) return;

      const data = ctx2d.getImageData(0, 0, width, height).data;
      const stride = 8;
      let totalSamples = 0;
      let clearedSamples = 0;

      for (let y = 0; y < height; y += stride) {
        for (let x = 0; x < width; x += stride) {
          const alpha = data[(y * width + x) * 4 + 3];
          totalSamples += 1;
          if (alpha < 90) clearedSamples += 1;
        }
      }

      const ratio = totalSamples > 0 ? clearedSamples / totalSamples : 0;
      const remainingPct = Math.max(0, Math.round((1 - ratio) * 100));
      meterEl.textContent = `❄️ Иней: ${remainingPct}%`;

      const bucket = Math.floor((ratio * 100) / 18);
      if (bucket > lastHapticBucket) {
        lastHapticBucket = bucket;
        ctx.haptic.impact('light');
      }

      if (ratio >= 0.55) {
        cleared = true;
        ctx.haptic.impact('medium');
        ctx.sfx?.snap?.();
        canvas.classList.add('is-cleared');
        meterEl.classList.add('is-hidden-fade');
        winBtn.classList.add('is-ready');
        tempValEl.textContent = '+24°C';
        thermoBtn.classList.add('is-warm');
        ctx.particles?.spawnFromElement?.(winBtn, { type: 'star', count: 10, spread: 64 });
      }
    };

    const onPointerDown = (e) => {
      if (cleared) return;
      e.preventDefault();
      activePointerId = e.pointerId;
      try {
        canvas.setPointerCapture(activePointerId);
      } catch {
        // Ignore
      }
      const pt = getCanvasPoint(e);
      lastPt = pt;
      eraseAt(pt.x, pt.y);
      maybeSpawnSnow(e.clientX, e.clientY);
      checkClearedPercent(false);
    };

    const onPointerMove = (e) => {
      if (cleared || activePointerId !== e.pointerId) return;
      e.preventDefault();
      const pt = getCanvasPoint(e);
      if (lastPt) eraseSegment(lastPt, pt);
      else eraseAt(pt.x, pt.y);
      lastPt = pt;
      maybeSpawnSnow(e.clientX, e.clientY);
      checkClearedPercent(false);
    };

    const onPointerUp = (e) => {
      if (activePointerId !== e.pointerId) return;
      try {
        if (canvas.hasPointerCapture && canvas.hasPointerCapture(activePointerId)) {
          canvas.releasePointerCapture(activePointerId);
        }
      } catch {
        // Ignore
      }
      activePointerId = null;
      lastPt = null;
      checkClearedPercent(true);
    };

    const onWinClick = () => {
      if (!cleared) return;
      ctx.haptic.impact('medium');
      ctx.particles?.spawnFromElement?.(winBtn, { type: 'sparkle', count: 12, spread: 70 });
      ctx.completeLevel();
    };

    const onCocoaClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = cocoaBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'Осторожно, горячо! ☕');
      ctx.particles?.spawnFromElement?.(cocoaBtn, { type: 'sparkle', count: 6, colors: ['#ffe6a3', '#ffb36b', '#ffffff'], spread: 36 });
    };

    const onThermoClick = () => {
      ctx.sfx?.tap?.();
      ctx.haptic.impact('light');
      const r = thermoBtn.getBoundingClientRect();
      ctx.showBubble?.(r.left + r.width / 2, r.top, 'За окном Север, дома — 6 звёзд');
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    winBtn.addEventListener('click', onWinClick);
    cocoaBtn.addEventListener('click', onCocoaClick);
    thermoBtn.addEventListener('click', onThermoClick);

    cleanupFn = () => {
      if (rafInitId) cancelAnimationFrame(rafInitId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      winBtn.removeEventListener('click', onWinClick);
      cocoaBtn.removeEventListener('click', onCocoaClick);
      thermoBtn.removeEventListener('click', onThermoClick);
    };
  },

  unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  },
};

export default level1;
