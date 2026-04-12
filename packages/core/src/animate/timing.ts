import type { TitlefxAnimationSpeed, TitlefxAnimationType } from "./types";

const SPEED_INTERVALS: Record<TitlefxAnimationSpeed, number> = {
  slow: 180,
  normal: 110,
  fast: 70,
};

/** Blink holds each frame longer; tab on/off should read clearly. */
const BLINK_SPEED_INTERVALS: Record<TitlefxAnimationSpeed, number> = {
  slow: 950,
  normal: 580,
  fast: 360,
};

const MIN_DELAY_FACTOR = 0.68;
const MAX_DELAY_FACTOR = 1.45;

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function lerp(start: number, end: number, amount: number): number {
  return start + (end - start) * amount;
}

function easeInOutQuad(value: number): number {
  const x = clamp01(value);
  if (x < 0.5) return 2 * x * x;
  return 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function getCycleProgress(index: number, frameCount: number): number {
  if (frameCount <= 1) return 0;
  return index / (frameCount - 1);
}

function getDelayFactor(
  type: TitlefxAnimationType,
  index: number,
  frameCount: number,
): number {
  const progress = getCycleProgress(index, frameCount);

  if (type === "bounce") {
    const fromEdgeToCenter = 1 - Math.abs(progress * 2 - 1);
    const eased = easeInOutQuad(fromEdgeToCenter);
    return lerp(MAX_DELAY_FACTOR, MIN_DELAY_FACTOR, eased);
  }

  if (type === "blink") {
    return 1;
  }

  const wave = 1 - Math.abs(progress * 2 - 1);
  const eased = easeInOutQuad(wave);
  return lerp(1.15, 0.82, eased);
}

/** Delay in ms before the next animation frame (used by browser schedulers). */
export function getNextDelay(
  type: TitlefxAnimationType,
  speed: TitlefxAnimationSpeed,
  index: number,
  frameCount: number,
): number {
  const base =
    type === "blink" ? BLINK_SPEED_INTERVALS[speed] : SPEED_INTERVALS[speed];
  const factor = getDelayFactor(type, index, frameCount);
  return Math.max(16, Math.round(base * factor));
}

/** Base interval table for loop/bounce (ms). */
export function getSpeedInterval(speed: TitlefxAnimationSpeed): number {
  return SPEED_INTERVALS[speed];
}
