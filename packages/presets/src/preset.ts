import { buildCustomPreset } from "./builders/custom";
import { buildDefaultPreset } from "./builders/default";
import { buildMediaPreset } from "./builders/media";
import { buildNotificationsPreset } from "./builders/notifications";
import { buildProgressPreset } from "./builders/progress";
import { formatPrefix, formatSuffix } from "./format";
import { presetPlaceholder } from "./placeholders";
import type {
  TitlePresetName,
  TitlePresetOptionsMap,
} from "./types";

export type {
  TitlePresetCommonOptions,
  TitlePresetName,
  TitlePresetOptionsMap,
  TitlePresetTabStatus,
} from "./types";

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
