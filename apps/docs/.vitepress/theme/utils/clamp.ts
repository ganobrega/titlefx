/** Mirrors `titlefx` preset count handling: non-negative integers (playground UI only). */
export function clampCount(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
}
