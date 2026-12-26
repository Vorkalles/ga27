/**
 * Pointer Events drag-and-drop helper for mobile & desktop.
 * Uses setPointerCapture and boundingClientRect intersection checks.
 */

export function rectsIntersect(a, b, padding = 0) {
  if (!a || !b) return false;
  return !(
    a.right - padding < b.left ||
    a.left + padding > b.right ||
    a.bottom - padding < b.top ||
    a.top + padding > b.bottom
  );
}

export function getOverlapArea(a, b) {
  if (!a || !b) return 0;
  const xOverlap = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const yOverlap = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  return xOverlap * yOverlap;
}

function resolveTargets(targets) {
  if (!targets) return [];
  const list = typeof targets === 'function' ? targets() : targets;
  if (!Array.isArray(list)) return list ? [list] : [];
  return list.filter(Boolean);
}

function findBestTarget(elRect, targets, padding = 0) {
  const candidates = resolveTargets(targets);
  let best = null;
  let bestArea = 0;

  for (const target of candidates) {
    const tRect = target.getBoundingClientRect();
    if (rectsIntersect(elRect, tRect, padding)) {
      const area = getOverlapArea(elRect, tRect);
      if (area > bestArea) {
        bestArea = area;
        best = target;
      }
    }
  }
  return best;
}

export function makeDraggable(element, options = {}) {
  const {
    targets = null,
    padding = 0,
    snapBack = false,
    threshold = 4,
    onStart = null,
    onMove = null,
    onEnd = null,
    onTap = null,
  } = options;

  let disabled = false;
  let pointerId = null;
  let startClientX = 0;
  let startClientY = 0;
  let baseX = 0;
  let baseY = 0;
  let currentX = 0;
  let currentY = 0;
  let moved = false;

  const applyTransform = (x, y, animate = false) => {
    element.style.transition = animate ? 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const reset = (animate = true) => {
    currentX = 0;
    currentY = 0;
    baseX = 0;
    baseY = 0;
    applyTransform(0, 0, animate);
  };

  const handlePointerDown = (e) => {
    if (disabled) return;
    if (e.button !== undefined && e.button !== 0) return;
    if (pointerId !== null) return;

    e.preventDefault();
    pointerId = e.pointerId;
    startClientX = e.clientX;
    startClientY = e.clientY;
    baseX = currentX;
    baseY = currentY;
    moved = false;

    element.classList.add('is-dragging');
    element.style.transition = 'none';

    try {
      element.setPointerCapture(pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }

    if (onStart) {
      onStart({ el: element, event: e, x: currentX, y: currentY });
    }
  };

  const handlePointerMove = (e) => {
    if (pointerId !== e.pointerId) return;
    e.preventDefault();

    const dx = e.clientX - startClientX;
    const dy = e.clientY - startClientY;
    if (!moved && Math.hypot(dx, dy) >= threshold) {
      moved = true;
    }

    currentX = baseX + dx;
    currentY = baseY + dy;
    applyTransform(currentX, currentY, false);

    const hitTarget = findBestTarget(element.getBoundingClientRect(), targets, padding);
    if (onMove) {
      onMove({
        el: element,
        event: e,
        dx,
        dy,
        x: currentX,
        y: currentY,
        distance: Math.hypot(currentX, currentY),
        hitTarget,
      });
    }
  };

  const finishDrag = (e, cancelled = false) => {
    if (pointerId !== e.pointerId) return;

    try {
      if (element.hasPointerCapture && element.hasPointerCapture(pointerId)) {
        element.releasePointerCapture(pointerId);
      }
    } catch {
      // Ignore release errors
    }

    pointerId = null;
    element.classList.remove('is-dragging');

    const dx = e.clientX - startClientX;
    const dy = e.clientY - startClientY;
    const hitTarget = cancelled
      ? null
      : findBestTarget(element.getBoundingClientRect(), targets, padding);

    if (!cancelled && !moved && onTap) {
      onTap({ el: element, event: e });
    }

    let handled = false;
    if (onEnd) {
      handled = Boolean(
        onEnd({
          el: element,
          event: e,
          dx,
          dy,
          x: currentX,
          y: currentY,
          distance: Math.hypot(currentX, currentY),
          moved,
          hitTarget,
          cancelled,
          reset,
        })
      );
    }

    if (snapBack && !handled) {
      reset(true);
    }
  };

  const handlePointerUp = (e) => finishDrag(e, false);
  const handlePointerCancel = (e) => finishDrag(e, true);

  element.addEventListener('pointerdown', handlePointerDown);
  element.addEventListener('pointermove', handlePointerMove);
  element.addEventListener('pointerup', handlePointerUp);
  element.addEventListener('pointercancel', handlePointerCancel);

  return {
    reset,
    setPosition(x, y, animate = false) {
      currentX = x;
      currentY = y;
      baseX = x;
      baseY = y;
      applyTransform(x, y, animate);
    },
    setDisabled(val) {
      disabled = Boolean(val);
    },
    destroy() {
      element.removeEventListener('pointerdown', handlePointerDown);
      element.removeEventListener('pointermove', handlePointerMove);
      element.removeEventListener('pointerup', handlePointerUp);
      element.removeEventListener('pointercancel', handlePointerCancel);
      element.classList.remove('is-dragging');
    },
  };
}
