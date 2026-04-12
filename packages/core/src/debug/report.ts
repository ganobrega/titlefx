import {
  TITLE_TAB_COMFORT_CHARS,
  TITLE_TAB_MAX_CHARS,
  TITLE_TAB_MAX_VISUAL_UNITS,
} from "./constants";
import type { TitlefxDebugLimits, TitlefxDebugReport } from "./types";
import { estimateTitleVisualUnits } from "./visual-units";

export function buildTitleDebugReport(
  title: string,
  limits: TitlefxDebugLimits = {
    comfortChars: TITLE_TAB_COMFORT_CHARS,
    maxChars: TITLE_TAB_MAX_CHARS,
    maxVisualUnits: TITLE_TAB_MAX_VISUAL_UNITS,
  },
): TitlefxDebugReport {
  const length = title.length;
  const visualUnits = estimateTitleVisualUnits(title);

  const withinComfortChars = length <= limits.comfortChars;
  const withinMaxChars = length <= limits.maxChars;
  const withinMaxVisual = visualUnits <= limits.maxVisualUnits;

  const canContinue = withinMaxChars && withinMaxVisual;

  const notes: string[] = [];

  if (withinComfortChars) {
    notes.push(
      `Comfort: length ${length} ≤ ${limits.comfortChars} (good for desktop tabs).`,
    );
  } else if (withinMaxChars) {
    notes.push(
      `Comfort: length ${length} is above ${limits.comfortChars} but still ≤ ${limits.maxChars}.`,
    );
  } else {
    notes.push(
      `Length ${length} exceeds desktop max (${limits.maxChars}); tab will truncate heavily.`,
    );
  }

  if (withinMaxVisual) {
    notes.push(
      `Visual budget: ~${visualUnits} ≤ ${limits.maxVisualUnits} (glyph mix is OK).`,
    );
  } else {
    notes.push(
      `Visual budget: ~${visualUnits} exceeds ~${limits.maxVisualUnits}; many wide letters or emoji shorten the readable part.`,
    );
  }

  if (canContinue) {
    notes.push("Overall: title can continue within desktop tab rules.");
  } else {
    notes.push("Overall: shorten the title for reliable desktop tab visibility.");
  }

  return {
    title,
    length,
    visualUnits,
    limits: { ...limits },
    rules: {
      withinComfortChars,
      withinMaxChars,
      withinMaxVisual,
    },
    canContinue,
    notes,
  };
}
