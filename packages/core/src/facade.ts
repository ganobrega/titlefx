import "./api";

import type { TitlefxApi } from "./api";
import { createDebugMethod } from "./debug-method";
import { createDisposeMethod } from "./dispose";
import { createPresetMethod } from "./preset";
import { hasDOM } from "./state";

export type {
  TitlePresetCommonOptions,
  TitlePresetName,
  TitlePresetOptionsMap,
  TitlePresetTabStatus,
} from "@titlefx/presets";

export type { Titlefx, TitlefxApi } from "./api";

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
