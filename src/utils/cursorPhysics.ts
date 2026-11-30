export type CursorMode = 'default' | 'button' | 'card' | 'text';

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MagneticTargetResult {
  x: number;
  y: number;
  ringWidth: number;
  ringHeight: number;
  borderRadius: number;
  magnetic: boolean;
  mode: CursorMode;
  label: string;
}

export const DEFAULT_RING_SIZE = 34;
export const CARD_RETICLE_WIDTH = 86;
export const CARD_RETICLE_HEIGHT = 34;

/**
 * Computes the magnetically attracted target coordinates and ring geometry
 * for the custom cursor when hovering interactive elements or project cards.
 */
export function computeMagneticTarget(
  pointerX: number,
  pointerY: number,
  mode: CursorMode,
  rect: RectLike | null,
): MagneticTargetResult {
  if (!rect || mode === 'default') {
    return {
      x: pointerX,
      y: pointerY,
      ringWidth: DEFAULT_RING_SIZE,
      ringHeight: DEFAULT_RING_SIZE,
      borderRadius: 999,
      magnetic: false,
      mode: 'default',
      label: '',
    };
  }

  if (mode === 'text') {
    return {
      x: pointerX,
      y: pointerY,
      ringWidth: 4,
      ringHeight: 24,
      borderRadius: 999,
      magnetic: false,
      mode: 'text',
      label: '',
    };
  }

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  if (mode === 'button') {
    // Strong magnetic attraction pulling the cursor halo smoothly toward the control center
    const pull = 0.38;
    const x = centerX + (pointerX - centerX) * (1 - pull);
    const y = centerY + (pointerY - centerY) * (1 - pull);

    // Clamp envelope so large controls still get a refined, proportional luminous halo
    const padX = 12;
    const padY = 10;
    const ringWidth = Math.min(Math.max(rect.width + padX, 42), 260);
    const ringHeight = Math.min(Math.max(rect.height + padY, 42), 110);
    const isTallOrSquare = rect.height >= 72;

    return {
      x,
      y,
      ringWidth,
      ringHeight,
      borderRadius: isTallOrSquare ? 26 : 999,
      magnetic: true,
      mode: 'button',
      label: '',
    };
  }

  // Project card mode: gentle magnetic pull toward card focal center + floating INSPECT pill
  const cardPull = 0.12;
  const x = pointerX + (centerX - pointerX) * cardPull;
  const y = pointerY + (centerY - pointerY) * cardPull;

  return {
    x,
    y,
    ringWidth: CARD_RETICLE_WIDTH,
    ringHeight: CARD_RETICLE_HEIGHT,
    borderRadius: 999,
    magnetic: true,
    mode: 'card',
    label: 'Inspect',
  };
}

/**
 * Exponentially damped frame-independent interpolation step.
 */
export function dampValue(current: number, target: number, lambda: number, dt: number): number {
  const clampedDt = Math.min(Math.max(dt, 0), 0.1);
  const factor = 1 - Math.exp(-lambda * clampedDt);
  const next = current + (target - current) * factor;
  return Math.abs(target - next) < 0.05 ? target : next;
}
