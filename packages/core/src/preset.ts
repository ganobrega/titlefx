import {
  createAnimationState,
  type TitlefxAnimationSpeed,
  type TitlefxAnimationType,
} from "./animate";
import {
  applyTabIconStatus,
  captureBaselineFaviconHref,
  startTitleAnimation,
  stopAnimation,
} from "./browser";
import { preset as formatPreset } from "@titlefx/presets";
import type {
  TitlePresetName,
  TitlePresetOptionsMap,
  TitlePresetTabStatus,
} from "@titlefx/presets";
import type { TitlefxApi } from "./api";
import { getState, hasDOM, setState, type TitlefxState } from "./state";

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

export function createPresetMethod(getApi: () => TitlefxApi) {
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
        (
          options.animation === "loop" ||
          options.animation === "bounce" ||
          options.animation === "blink"
        )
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
