import {
  createAnimationState,
  createBackAndForthFrames,
  createBlinkFrames,
  createLoopFrames,
  getNextDelay,
  getSpeedInterval,
  startTitleAnimation,
  stopAnimation,
  type TitlefxAnimationState,
  type TitlefxAnimationSpeed,
  type TitlefxAnimationType,
} from "./animate";
import { buildTitleDebugReport, type TitlefxDebugReport } from "./debug";
import { applyTabIconStatus, captureBaselineFaviconHref } from "./favicon";
import {
  preset as formatPreset,
  type TitlePresetName,
  type TitlePresetOptionsMap,
  type TitlePresetTabStatus,
} from "./preset";

export { clampCount, clampProgress } from "./clamp";

export type {
  TitlePresetCommonOptions,
  TitlePresetName,
  TitlePresetOptionsMap,
  TitlePresetTabStatus,
} from "./preset";

export {
  createAnimationState,
  createBackAndForthFrames,
  createBlinkFrames,
  createLoopFrames,
  getNextDelay,
  getSpeedInterval,
  startTitleAnimation,
  stopAnimation,
} from "./animate";

export type {
  TitlefxAnimationSpeed,
  TitlefxAnimationState,
  TitlefxAnimationType,
} from "./animate";

export type { TitlefxDebugLimits, TitlefxDebugReport, TitlefxDebugRules } from "./debug";

export {
  TITLE_TAB_COMFORT_CHARS,
  TITLE_TAB_MAX_CHARS,
  TITLE_TAB_MAX_VISUAL_UNITS,
  buildTitleDebugReport,
  estimateTitleVisualUnits,
} from "./debug";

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

type TitlefxState = {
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

const STATE_KEY = "__titlefx_state__";

function hasDOM(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

function getState(): TitlefxState | null {
  if (!hasDOM()) return null;
  return ((window as any)[STATE_KEY] as TitlefxState | null | undefined) ?? null;
}

function setState(next: TitlefxState): void {
  if (!hasDOM()) return;
  (window as any)[STATE_KEY] = next;
}

function clearState(): void {
  if (!hasDOM()) return;
  delete (window as any)[STATE_KEY];
}

function normalizePresetTabStatus(
  raw: boolean | TitlePresetTabStatus | undefined,
): TitlePresetTabStatus | null {
  if (raw === true || raw === "warning") return "warning";
  if (raw === "error") return "error";
  if (raw === "info") return "info";
  if (raw === "success") return "success";
  return null;
}

function resolvedIconOption(options: Record<string, unknown>): string | null {
  const v = options.icon;
  if (typeof v !== "string") return null;
  const t = v.trim();
  if (!t || typeof document === "undefined") return null;
  try {
    return new URL(t, document.baseURI).href;
  } catch {
    return null;
  }
}

function createPresetMethod(getApi: () => TitlefxApi) {
  return function preset<TName extends TitlePresetName>(
    name: TName,
    options?: TitlePresetOptionsMap[TName],
  ): string {
    if (!options) return formatPreset(name as any);

    const built = formatPreset(name as any, options as any);

    if (hasDOM()) {
      const current = getState();
      const originalTitle = current?.originalTitle ?? document.title;
      const originalFaviconHref =
        current?.originalFaviconHref ?? captureBaselineFaviconHref();
      const opts = options as unknown as Record<string, unknown>;
      const iconOverride = resolvedIconOption(opts);
      const faviconSourceHref =
        iconOverride != null
          ? iconOverride
          : (current?.faviconSourceHref ?? originalFaviconHref);

      const tabStatus = normalizePresetTabStatus(options.status);

      stopAnimation(current?.animation ?? null);

      applyTabIconStatus(faviconSourceHref, tabStatus);

      const nextState: TitlefxState = {
        originalTitle,
        lastTitle: built,
        lastPreset: name,
        lastOptions: opts,
        animation: createAnimationState(),
        originalFaviconHref,
        faviconSourceHref,
      };

      if (
        options.animate &&
        (options.animation === "loop" ||
          options.animation === "bounce" ||
          options.animation === "blink")
      ) {
        const animationType = options.animation as TitlefxAnimationType;
        const speed = (options.speed ?? "normal") as TitlefxAnimationSpeed;
        startTitleAnimation(
          nextState.animation,
          built,
          animationType,
          speed,
          (value) => {
            document.title = value;
          },
        );
      } else {
        document.title = built;
      }

      setState(nextState);
      window.titlefx = getApi();
    }

    return built;
  };
}

function createDisposeMethod(getApi: () => TitlefxApi) {
  return function dispose(): void {
    if (!hasDOM()) return;

    const state = getState();
    stopAnimation(state?.animation ?? null);
    if (state) {
      document.title = state.originalTitle;
      if (state.originalFaviconHref != null) {
        applyTabIconStatus(state.originalFaviconHref, null);
      }
    }
    clearState();

    window.titlefx = getApi();
  };
}

function createDebugMethod() {
  return function debug(overrideTitle?: string) {
    let title: string;
    if (overrideTitle !== undefined) {
      title = overrideTitle;
    } else if (hasDOM()) {
      title = document.title;
    } else {
      title = getState()?.lastTitle ?? "";
    }
    return buildTitleDebugReport(title);
  };
}

function createTitlefx(): TitlefxApi {
  const api = {} as TitlefxApi;
  const getApi = () => api;

  api.preset = createPresetMethod(getApi);
  api.dispose = createDisposeMethod(getApi);
  api.debug = createDebugMethod();

  return api;
}

const titlefx = createTitlefx();

export const titlefxPreset = titlefx.preset;
export const titlefxDispose = titlefx.dispose;
export const titlefxDebug = titlefx.debug;

if (hasDOM()) {
  window.titlefx = titlefx;
}

export { titlefx };
export default titlefx;
