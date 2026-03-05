import { removeDiacritics } from "./utils";

export function slugify(input: string, options: { separator?: string } = {}): string {
  const sep = options.separator ?? "-";
  let result = removeDiacritics(input)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, sep);

  // Trim leading/trailing separator characters without dynamic regex
  while (result.startsWith(sep)) result = result.slice(sep.length);
  while (result.endsWith(sep)) result = result.slice(0, -sep.length);

  return result;
}
