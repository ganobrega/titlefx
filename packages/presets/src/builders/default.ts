import {
  formatDefaultSeparator,
  joinWith,
  str,
} from "../format";
import type { TitlePresetOptionsMap } from "../types";

export function buildDefaultPreset(
  options: TitlePresetOptionsMap["default"],
  pre: string,
  suf: string,
): string {
  const title = str(options.title || options.context).trim();
  const brand = str(options.brand).trim();
  const core = joinWith(title, formatDefaultSeparator(options.separator), brand);
  return `${pre}${core}${suf}`;
}
