/** Braille pattern blank — visible as empty space in many tab UIs. */
const BRAILLE_BLANK = "\u2800";

export function createLoopFrames(text: string): string[] {
  if (!text) return [""];

  const gap = "\u2800\u2800\u2800\u2800\u2800\u2800";
  const source = `${text}${gap}`;
  const frames: string[] = [];
  const gapStart = text.length;

  for (let i = 0; i < source.length; i += 1) {
    const frame = source.slice(i) + source.slice(0, i);
    frames.push(frame);

    // Hold a little longer while crossing the wrap gap so it does not feel
    // disproportionately fast when the visible text gets sparse.
    if (i >= gapStart || i <= 1) {
      frames.push(frame);
    }
  }

  return frames;
}

/**
 * Alternates between the real title and the same length in Braille blanks
 * (tab keeps width; text appears to blink off/on).
 */
export function createBlinkFrames(text: string): string[] {
  if (!text) return [""];

  const blanked = Array.from(text, () => BRAILLE_BLANK).join("");
  return [text, blanked];
}

export function createBackAndForthFrames(text: string): string[] {
  if (!text) return [""];

  const travel = Math.max(4, Math.min(10, Math.ceil(text.length / 3)));
  const spacer = "\u2800";
  const forward: string[] = [];

  for (let offset = travel; offset >= 0; offset -= 1) {
    forward.push(spacer.repeat(offset) + text);
  }

  if (forward.length <= 2) return forward;
  return [...forward, ...forward.slice(1, -1).reverse()];
}
