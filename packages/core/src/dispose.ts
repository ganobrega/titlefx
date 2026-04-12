import { applyTabIconStatus, stopAnimation } from "./browser";
import type { TitlefxApi } from "./api";
import { clearState, getState, hasDOM } from "./state";

export function createDisposeMethod(getApi: () => TitlefxApi) {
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
