export type TrimMode = "both" | "start" | "end";

export function trimText(input: string, mode: TrimMode = "both"): string {
  switch (mode) {
    case "start":
      return input.replace(/^[\s\uFEFF\xA0]+/gm, "");
    case "end":
      return input.replace(/[\s\uFEFF\xA0]+$/gm, "");
    case "both":
    default:
      return input
        .replace(/^[\s\uFEFF\xA0]+/gm, "")
        .replace(/[\s\uFEFF\xA0]+$/gm, "");
  }
}

export function normalizeWhitespace(input: string): string {
  return input
    .split(/\r?\n/)
    .map((line) => line.replace(/[\t ]+/g, " ").trim())
    .join("\n");
}
