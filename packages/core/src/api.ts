import type { TitlefxDebugReport } from "./debug/types";
import type { TitlePresetName, TitlePresetOptionsMap } from "@titlefx/presets";

export type TitlefxApi = {
  preset<TName extends TitlePresetName>(
    name: TName,
    options?: TitlePresetOptionsMap[TName],
  ): string;
  dispose(): void;
  /**
   * Checks the current (or given) title against desktop tab length rules:
   * ~55 chars comfort, 60 max by count, ~70 max by approximate glyph width.
   */
  debug(overrideTitle?: string): TitlefxDebugReport;
};

export type Titlefx = TitlefxApi;

declare global {
  interface Window {
    /** Singleton API + state lives in `window` for framework-agnostic use. */
    titlefx?: TitlefxApi;
  }
}

export {};
