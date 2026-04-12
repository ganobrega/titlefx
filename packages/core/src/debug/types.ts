export type TitlefxDebugLimits = {
  comfortChars: number;
  maxChars: number;
  maxVisualUnits: number;
};

export type TitlefxDebugRules = {
  withinComfortChars: boolean;
  withinMaxChars: boolean;
  withinMaxVisual: boolean;
};

export type TitlefxDebugReport = {
  title: string;
  /** `String#length` (UTF-16 code units; many emoji count as 2). */
  length: number;
  /** Heuristic tab “width”; compare to `limits.maxVisualUnits`. */
  visualUnits: number;
  limits: TitlefxDebugLimits;
  rules: TitlefxDebugRules;
  /**
   * `true` when both character and visual budgets are respected
   * (`withinMaxChars` and `withinMaxVisual`).
   */
  canContinue: boolean;
  /** Human-readable outcomes per rule / hints when something fails. */
  notes: string[];
};
