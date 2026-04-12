export type TitlefxAnimationState = {
  timer: number | null;
  type: "loop" | "bounce" | "blink" | null;
  index: number;
  frames: string[];
};

export type TitlefxAnimationSpeed = "slow" | "normal" | "fast";
export type TitlefxAnimationType = "loop" | "bounce" | "blink";
