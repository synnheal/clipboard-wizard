import { splitLines, joinLines } from "./utils";

export type SortOrder = "asc" | "desc";

export function sortLines(
  input: string,
  options: { order?: SortOrder; caseSensitive?: boolean } = {}
): string {
  const { order = "asc", caseSensitive = false } = options;
  const lines = splitLines(input);
  lines.sort((a, b) => {
    const valA = caseSensitive ? a : a.toLowerCase();
    const valB = caseSensitive ? b : b.toLowerCase();
    const cmp = valA.localeCompare(valB);
    return order === "desc" ? -cmp : cmp;
  });
  return joinLines(lines);
}

export function uniqueLines(
  input: string,
  options: { caseSensitive?: boolean } = {}
): string {
  const { caseSensitive = false } = options;
  const lines = splitLines(input);
  const seen = new Set<string>();
  const result: string[] = [];
  for (const line of lines) {
    const key = caseSensitive ? line : line.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(line);
    }
  }
  return joinLines(result);
}

export function removeEmptyLines(input: string): string {
  return joinLines(splitLines(input).filter((line) => line.trim().length > 0));
}

export function reverseLines(input: string): string {
  return joinLines(splitLines(input).reverse());
}

export function shuffleLines(input: string): string {
  const lines = splitLines(input);
  for (let i = lines.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lines[i], lines[j]] = [lines[j], lines[i]];
  }
  return joinLines(lines);
}
