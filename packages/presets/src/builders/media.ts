import { formatJoiner, joinWith, str } from "../format";
import type { TitlePresetOptionsMap } from "../types";

export function buildMediaPreset(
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
