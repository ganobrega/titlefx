import type { TitlePresetName } from "./types";

/** Placeholder strings when `preset(name)` is called without options (docs / UX). */
export function presetPlaceholder(name: TitlePresetName): string {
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
