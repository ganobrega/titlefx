import { clampCount } from "@titlefx/utils";

export function str(v: unknown): string {
  if (v === undefined || v === null) return "";
  return String(v);
}

export function formatPrefix(prefix: unknown): string {
  const t = str(prefix).trim();
  if (!t) return "";
  return `${t} `;
}

export function formatSuffix(suffix: unknown): string {
  const t = str(suffix).trim();
  if (!t) return "";
  return ` ${t}`;
}

export function formatJoiner(joiner: string): string {
  return ` ${joiner.trim()} `;
}

export function formatSeparator(separator: unknown): string {
  const t = str(separator).trim();
  // Default separator is "•" (rendered as " • ").
  return formatJoiner(t || "•");
}

export function joinWith(a: string, joiner: string, b: string): string {
  const left = a.trim();
  const right = b.trim();
  if (!left && !right) return "";
  if (!left) return right;
  if (!right) return left;
  return `${left}${joiner}${right}`;
}

export function formatDefaultSeparator(separator: unknown): string {
  const t = str(separator).trim();
  return formatJoiner(t || "-");
}

export function formatNotificationsCount(count: unknown): string {
  if (count === undefined) return "";
  const n = clampCount(Number(count));
  return `(${n}) `;
}

export function formatProgressCount(count: unknown): string {
  if (count === undefined) return "";
  const n = clampCount(Number(count));
  return `[${n}%] `;
}
