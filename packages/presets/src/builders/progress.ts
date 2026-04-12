import {
  formatProgressCount,
  formatSeparator,
  joinWith,
  str,
} from "../format";
import type { TitlePresetOptionsMap } from "../types";

export function buildProgressPreset(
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
