import type { TitlefxAnimationState } from "./types";

export function createAnimationState(): TitlefxAnimationState {
  return {
    timer: null,
    type: null,
    index: 0,
    frames: [],
  };
}
