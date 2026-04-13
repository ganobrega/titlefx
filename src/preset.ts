import { clampCount } from "./clamp";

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

function str(v: unknown): string {
  if (v === undefined || v === null) return "";
  return String(v);
}

function formatPrefix(prefix: unknown): string {
  const t = str(prefix).trim();
  if (!t) return "";
  return `${t} `;
}

function formatSuffix(suffix: unknown): string {
  const t = str(suffix).trim();
  if (!t) return "";
  return ` ${t}`;
}

function formatJoiner(joiner: string): string {
  return ` ${joiner.trim()} `;
}

function formatSeparator(separator: unknown): string {
  const t = str(separator).trim();
  return formatJoiner(t || "•");
}

function joinWith(a: string, joiner: string, b: string): string {
  const left = a.trim();
  const right = b.trim();
  if (!left && !right) return "";
  if (!left) return right;
  if (!right) return left;
  return `${left}${joiner}${right}`;
}

function formatDefaultSeparator(separator: unknown): string {
  const t = str(separator).trim();
  return formatJoiner(t || "-");
}

function formatNotificationsCount(count: unknown): string {
  if (count === undefined) return "";
  const n = clampCount(Number(count));
  return `(${n}) `;
}

function formatProgressCount(count: unknown): string {
  if (count === undefined) return "";
  const n = clampCount(Number(count));
  return `[${n}%] `;
}

function presetPlaceholder(name: TitlePresetName): string {
  switch (name) {
    case "default":
      return "{pre}{title}{separator}{brand}{suf}";
    case "media":
      return "{pre}{content} - {author} | {brand}{suf}";
    case "notifications":
      return "{pre}({count}) {brand}{separator}{context}{suf}";
    case "progress":
      return "{pre}[{count}%] {brand}{separator}{context}{suf}";
    case "custom":
      return "{template}";
    default: {
      const _exhaustive: never = name;
      return _exhaustive;
    }
  }
}

function buildDefaultPreset(
  options: TitlePresetOptionsMap["default"],
  pre: string,
  suf: string,
): string {
  const title = str(options.title || options.context).trim();
  const brand = str(options.brand).trim();
  const core = joinWith(title, formatDefaultSeparator(options.separator), brand);
  return `${pre}${core}${suf}`;
}

function buildMediaPreset(
  options: TitlePresetOptionsMap["media"],
  pre: string,
  suf: string,
): string {
  const content = str(options.content).trim();
  const author = str(options.author).trim();
  const brand = str(options.brand).trim();
  const left = joinWith(content, formatJoiner("-"), author);
  const core = joinWith(left, formatJoiner("|"), brand);
  return `${pre}${core}${suf}`;
}

function buildNotificationsPreset(
  options: TitlePresetOptionsMap["notifications"],
  pre: string,
  suf: string,
): string {
  const count = formatNotificationsCount(options.count);
  const brand = str(options.brand).trim();
  const context = str(options.context).trim();
  const core = joinWith(brand, formatSeparator(options.separator), context);
  return `${pre}${count}${core}${suf}`;
}

function buildProgressPreset(
  options: TitlePresetOptionsMap["progress"],
  pre: string,
  suf: string,
): string {
  const count = formatProgressCount(options.count);
  const brand = str(options.brand).trim();
  const context = str(options.context).trim();
  const core = joinWith(brand, formatSeparator(options.separator), context);
  return `${pre}${count}${core}${suf}`;
}

function formatCustomValue(key: string, value: unknown): string {
  if (value === undefined || value === null) return "";

  if (key === "prefix" || key === "pre") {
    return formatPrefix(value);
  }

  if (key === "suffix" || key === "suf") {
    return formatSuffix(value);
  }

  if (key === "separator") {
    return formatSeparator(value);
  }

  return str(value);
}

function formatCustomTemplate(
  template: string,
  options: TitlePresetOptionsMap["custom"],
): string {
  return template.replace(/\{([^}]+)\}/g, (_match, rawKey: string) => {
    const key = rawKey.trim();

    if (key === "pre") return formatPrefix(options.prefix);
    if (key === "suf") return formatSuffix(options.suffix);

    return formatCustomValue(key, options[key]);
  });
}

function buildCustomPreset(
  options: TitlePresetOptionsMap["custom"],
  pre: string,
  suf: string,
): string {
  const template = str(options.template).trim();
  if (!template) return `${pre}${suf}`.trim();
  return formatCustomTemplate(template, options).trim();
}

export function preset(
  name: "default",
  options?: TitlePresetOptionsMap["default"],
): string;
export function preset(
  name: "media",
  options?: TitlePresetOptionsMap["media"],
): string;
export function preset(
  name: "notifications",
  options?: TitlePresetOptionsMap["notifications"],
): string;
export function preset(
  name: "progress",
  options?: TitlePresetOptionsMap["progress"],
): string;
export function preset(
  name: "custom",
  options?: TitlePresetOptionsMap["custom"],
): string;
export function preset(
  name: TitlePresetName,
  options?: TitlePresetOptionsMap[TitlePresetName],
): string {
  if (!options) {
    return presetPlaceholder(name);
  }

  const pre = formatPrefix(options.prefix);
  const suf = formatSuffix(options.suffix);

  switch (name) {
    case "default":
      return buildDefaultPreset(
        options as TitlePresetOptionsMap["default"],
        pre,
        suf,
      );
    case "media":
      return buildMediaPreset(options as TitlePresetOptionsMap["media"], pre, suf);
    case "notifications":
      return buildNotificationsPreset(
        options as TitlePresetOptionsMap["notifications"],
        pre,
        suf,
      );
    case "progress":
      return buildProgressPreset(
        options as TitlePresetOptionsMap["progress"],
        pre,
        suf,
      );
    case "custom":
      return buildCustomPreset(
        options as TitlePresetOptionsMap["custom"],
        pre,
        suf,
      );
    default: {
      const _exhaustive: never = name;
      return _exhaustive;
    }
  }
}
