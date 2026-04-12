const NARROW_ASCII = new Set(
  "il1|!'.,;:`\"[](){}".split(""),
);

const WIDE_ASCII = new Set("wmWM@%&".split(""));

/**
 * Sums approximate visual units for tab truncation (proportional fonts).
 */
export function estimateTitleVisualUnits(title: string): number {
  let total = 0;
  for (let i = 0; i < title.length; ) {
    const cp = title.codePointAt(i)!;
    const ch = String.fromCodePoint(cp);
    let w: number;
    if (cp === 0x20) {
      w = 0.35;
    } else if (cp < 0x80) {
      const s = String.fromCodePoint(cp);
      if (NARROW_ASCII.has(s)) w = 0.78;
      else if (WIDE_ASCII.has(s)) w = 1.28;
      else w = 1;
    } else if (cp >= 0x1f300 || (cp >= 0x2600 && cp <= 0x27bf)) {
      w = 2;
    } else if (cp >= 0x4e00 && cp <= 0x9fff) {
      w = 1.2;
    } else {
      w = 1.05;
    }
    total += w;
    i += ch.length;
  }
  return Math.round(total * 10) / 10;
}
