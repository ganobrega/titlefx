export type TitlePresetName =
  | "default"
  | "media"
  | "notifications"
  | "progress"
  | "custom";

/** Tab favicon badge variant. `true` in options is treated as `"warning"`. */
export type TitlePresetTabStatus = "error" | "info" | "success" | "warning";

export type TitlePresetCommonOptions = {
  /** Trim + append a single trailing space (e.g. `"🔥 "`). */
  prefix?: string;
  /** Trim + prepend a single leading space (e.g. `" ❤️😍"`). */
  suffix?: string;
  /**
   * Composites the tab favicon with a small status badge (bottom-right): `error` / `warning` /
   * `info` use a colored dot; `success` draws a green check on the favicon. `true` is the same as
   * `"warning"`. Requires an
   * existing `link[rel~=icon]` in the document.
   */
  status?: boolean | TitlePresetTabStatus;
  /**
   * Sets the tab favicon `href` to this URL (relative paths resolve against `document.baseURI`).
   * Used as the image source when `status` is set; without `status`, links are updated to this URL
   * only. Omit on later calls to keep the current source. `dispose()` restores the original icon.
   */
  icon?: string;
  /** Enable animated title rendering when applied via `titlefx.preset(...)`. */
  animate?: boolean;
  /** Supported animation types. */
  animation?: "loop" | "bounce" | "blink";
  /** Animation speed preset. */
  speed?: "slow" | "normal" | "fast";
};

export type TitlePresetOptionsMap = {
  default: TitlePresetCommonOptions & {
    separator?: string;
    /** Alias for title. If `title` is empty, `context` is used. */
    context?: string;
    title?: string;
    brand?: string;
  };
  media: TitlePresetCommonOptions & {
    content?: string;
    author?: string;
    brand?: string;
  };
  notifications: TitlePresetCommonOptions & {
    separator?: string;
    context?: string;
    brand?: string;
    count?: number;
  };
  progress: TitlePresetCommonOptions & {
    separator?: string;
    context?: string;
    brand?: string;
    count?: number;
  };
  custom: TitlePresetCommonOptions & {
    template?: string;
    separator?: string;
    count?: string | number;
    [key: string]: unknown;
  };
};
