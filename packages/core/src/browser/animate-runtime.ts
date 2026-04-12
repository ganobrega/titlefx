import {
  createBackAndForthFrames,
  createBlinkFrames,
  createLoopFrames,
  getNextDelay,
  getSpeedInterval,
  type TitlefxAnimationSpeed,
  type TitlefxAnimationState,
  type TitlefxAnimationType,
} from "../animate";

type AnimationTimerMode = "raf" | "timeout";
type AnimationRuntime = {
  timerMode: AnimationTimerMode | null;
  visibilityHandler: (() => void) | null;
  intervalTimer: number | null;
  timeoutTimer: number | null;
};

const animationRuntime = new WeakMap<TitlefxAnimationState, AnimationRuntime>();

function getRuntime(state: TitlefxAnimationState): AnimationRuntime {
  let runtime = animationRuntime.get(state);
  if (!runtime) {
    runtime = {
      timerMode: null,
      visibilityHandler: null,
      intervalTimer: null,
      timeoutTimer: null,
    };
    animationRuntime.set(state, runtime);
  }
  return runtime;
}

export function stopAnimation(state: TitlefxAnimationState | null): void {
  if (!state) return;

  const runtime = getRuntime(state);
  if (runtime.timerMode === "timeout" && runtime.timeoutTimer !== null) {
    window.clearTimeout(runtime.timeoutTimer);
  } else if (runtime.timerMode === "raf" && state.timer !== null) {
    window.cancelAnimationFrame(state.timer);
  }

  if (runtime.intervalTimer !== null) {
    window.clearInterval(runtime.intervalTimer);
  }

  state.timer = null;
  runtime.timerMode = null;
  runtime.intervalTimer = null;
  runtime.timeoutTimer = null;

  if (runtime.visibilityHandler) {
    document.removeEventListener("visibilitychange", runtime.visibilityHandler);
    runtime.visibilityHandler = null;
  }
}

export function startTitleAnimation(
  state: TitlefxAnimationState,
  text: string,
  type: TitlefxAnimationType,
  speed: TitlefxAnimationSpeed,
  onFrame: (value: string) => void,
): void {
  const frames =
    type === "bounce"
      ? createBackAndForthFrames(text)
      : type === "blink"
        ? createBlinkFrames(text)
        : createLoopFrames(text);

  state.type = type;
  state.frames = frames;
  state.index = 0;

  onFrame(frames[0] ?? text);

  if (frames.length <= 1) {
    state.timer = null;
    return;
  }

  const runtime = getRuntime(state);
  let nextTickAt = performance.now() + getNextDelay(type, speed, state.index, frames.length);

  const advanceFrame = (now: number) => {
    if (now < nextTickAt) return false;

    state.index = state.index >= state.frames.length - 1 ? 0 : state.index + 1;
    onFrame(state.frames[state.index] ?? text);
    nextTickAt += getNextDelay(type, speed, state.index, state.frames.length);
    return true;
  };

  const catchUpFrames = (now: number) => {
    if (type === "blink" && getRuntime(state).timerMode === "timeout") {
      if (now < nextTickAt) return false;

      state.index = state.index >= state.frames.length - 1 ? 0 : state.index + 1;
      onFrame(state.frames[state.index] ?? text);
      nextTickAt = now + getNextDelay(type, speed, state.index, frames.length);
      return true;
    }

    let advanced = false;
    let guard = 0;

    while (now >= nextTickAt && guard < Math.max(4, state.frames.length * 2)) {
      advanced = advanceFrame(now) || advanced;
      guard += 1;
    }

    if (now > nextTickAt) {
      nextTickAt = now + getNextDelay(type, speed, state.index, frames.length);
    }

    return advanced;
  };

  const clearScheduledTick = () => {
    if (runtime.timerMode === "timeout" && runtime.timeoutTimer !== null) {
      window.clearTimeout(runtime.timeoutTimer);
    } else if (runtime.timerMode === "raf" && state.timer !== null) {
      window.cancelAnimationFrame(state.timer);
    }
    if (runtime.intervalTimer !== null) {
      window.clearInterval(runtime.intervalTimer);
    }
    state.timer = null;
    runtime.timerMode = null;
    runtime.intervalTimer = null;
    runtime.timeoutTimer = null;
  };

  const scheduleVisibleTick = () => {
    clearScheduledTick();
    runtime.timerMode = "raf";

    const tick = (now: number) => {
      catchUpFrames(now);
      if (runtime.timerMode !== "raf") return;
      state.timer = window.requestAnimationFrame(tick);
    };

    state.timer = window.requestAnimationFrame(tick);
  };

  const scheduleHiddenTick = () => {
    clearScheduledTick();
    runtime.timerMode = "timeout";

    const poll = () => {
      const now = performance.now();
      catchUpFrames(now);
      if (runtime.timerMode !== "timeout") return;
    };

    const startInterval = () => {
      poll();
      if (runtime.timerMode !== "timeout") return;

      const intervalMs = Math.max(
        16,
        Math.min(
          getSpeedInterval(speed),
          getNextDelay(type, speed, state.index, frames.length),
        ),
      );
      runtime.intervalTimer = window.setInterval(poll, intervalMs);
    };

    const delay = Math.max(16, Math.round(nextTickAt - performance.now()));
    runtime.timeoutTimer = window.setTimeout(startInterval, delay);
    state.timer = runtime.timeoutTimer;
  };

  const syncScheduler = () => {
    if (document.hidden) {
      scheduleHiddenTick();
    } else {
      scheduleVisibleTick();
    }
  };

  runtime.visibilityHandler = syncScheduler;
  document.addEventListener("visibilitychange", syncScheduler);
  syncScheduler();
}
