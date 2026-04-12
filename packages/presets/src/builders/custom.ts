import {
  formatPrefix,
  formatSeparator,
  formatSuffix,
  str,
} from "../format";
import type { TitlePresetOptionsMap } from "../types";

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

export function buildCustomPreset(
  options: TitlePresetOptionsMap["custom"],
  pre: string,
  suf: string,
): string {
  const template = str(options.template).trim();
  if (!template) return `${pre}${suf}`.trim();
  return formatCustomTemplate(template, options).trim();
}
