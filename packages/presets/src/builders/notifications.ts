import {
  formatNotificationsCount,
  formatSeparator,
  joinWith,
  str,
} from "../format";
import type { TitlePresetOptionsMap } from "../types";

export function buildNotificationsPreset(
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
