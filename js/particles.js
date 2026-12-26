/**
 * Lightweight CSS/SVG particle spawner for micro-feedback.
 * Spawns 6–12 particles at viewport (x, y) and cleans them up automatically.
 */

const SHAPES = {
  star: (color) =>
    `<svg viewBox="0 0 16 16" width="14" height="14" fill="${color}" aria-hidden="true"><polygon points="8,1 10.2,5.6 15.2,6.2 11.4,9.6 12.4,14.6 8,12 3.6,14.6 4.6,9.6 0.8,6.2 5.8,5.6"/></svg>`,
  snow: (color) =>
    `<svg viewBox="0 0 16 16" width="12" height="12" stroke="${color}" stroke-width="1.8" stroke-linecap="round" fill="none" aria-hidden="true"><path d="M8 2v12M2 8h12M3.8 3.8l8.4 8.4M12.2 3.8l-8.4 8.4"/></svg>`,
  heart: (color) =>
    `<svg viewBox="0 0 16 16" width="14" height="14" fill="${color}" aria-hidden="true"><path d="M8 14s-5.8-3.6-5.8-7.4C2.2 4.3 4 2.8 5.8 2.8c1 0 1.8.5 2.2 1.3.4-.8 1.2-1.3 2.2-1.3 1.8 0 3.6 1.5 3.6 3.8C13.8 10.4 8 14 8 14z"/></svg>`,
  sparkle: (color) =>
    `<svg viewBox="0 0 16 16" width="12" height="12" fill="${color}" aria-hidden="true"><path d="M8 1 L9.8 6.2 L15 8 L9.8 9.8 L8 15 L6.2 9.8 L1 8 L6.2 6.2 Z"/></svg>`,
};

const DEFAULT_COLORS = {
  star: ['#ffe98a', '#ffd56b', '#ffffff', '#ffb84d'],
  snow: ['#ffffff', '#d8f2ff', '#a8e2ff'],
  heart: ['#ff5e7e', '#ff85a1', '#ffd1dc', '#ff4769'],
  sparkle: ['#ffe98a', '#70e4ff', '#ff7aa2', '#7cff9b', '#ffffff'],
};

let layerEl = null;

function ensureLayer() {
  if (layerEl && document.body.contains(layerEl)) return layerEl;
  layerEl = document.createElement('div');
  layerEl.className = 'particles-layer';
  layerEl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layerEl);
  return layerEl;
}

export function spawnAt(x, y, options = {}) {
  const {
    type = 'sparkle',
    count = 9,
    colors = DEFAULT_COLORS[type] || DEFAULT_COLORS.sparkle,
    spread = 54,
    duration = 720,
    scale = 1,
  } = options;

  const layer = ensureLayer();
  const shapeFn = SHAPES[type] || SHAPES.sparkle;
  const clampedCount = Math.max(4, Math.min(14, count));

  for (let i = 0; i < clampedCount; i += 1) {
    const p = document.createElement('span');
    p.className = 'fx-particle';
    const color = colors[i % colors.length];
    p.innerHTML = shapeFn(color);

    const angle = (Math.PI * 2 * i) / clampedCount + (Math.random() - 0.5) * 0.5;
    const dist = spread * (0.45 + Math.random() * 0.65);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - (type === 'heart' ? 22 : 8);
    const rot = (Math.random() * 140 - 70).toFixed(0);
    const pScale = (scale * (0.72 + Math.random() * 0.55)).toFixed(2);
    const dur = Math.round(duration * (0.82 + Math.random() * 0.34));

    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    p.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    p.style.setProperty('--rot', `${rot}deg`);
    p.style.setProperty('--scale', pScale);
    p.style.animationDuration = `${dur}ms`;

    layer.appendChild(p);
    setTimeout(() => {
      p.remove();
    }, dur + 40);
  }
}

export function spawnFromElement(el, options = {}) {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  spawnAt(rect.left + rect.width / 2, rect.top + rect.height / 2, options);
}

export const particles = {
  spawnAt,
  spawnFromElement,
};

export default particles;
