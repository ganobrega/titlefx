import type { TitlefxAnimationState } from "./animate";
import type { TitlePresetName } from "@titlefx/presets";

export type TitlefxState = {
  originalTitle: string;
  lastTitle: string;
  lastPreset: TitlePresetName;
  lastOptions: Record<string, unknown>;
  animation: TitlefxAnimationState;
  /** First captured tab icon `href`; `dispose()` restores this. */
  originalFaviconHref: string | null;
  /** URL used to draw the favicon / badge (updated when `options.icon` is set). */
  faviconSourceHref: string | null;
};

export const STATE_KEY = "__titlefx_state__";

export function hasDOM(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

export function getState(): TitlefxState | null {
  if (!hasDOM()) return null;
  return ((window as any)[STATE_KEY] as TitlefxState | null | undefined) ?? null;
}

export function setState(next: TitlefxState): void {
  if (!hasDOM()) return;
  (window as any)[STATE_KEY] = next;
}

export function clearState(): void {
  if (!hasDOM()) return;
  delete (window as any)[STATE_KEY];
}
