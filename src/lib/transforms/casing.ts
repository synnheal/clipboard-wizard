export type CaseType =
  | "upper"
  | "lower"
  | "title"
  | "sentence"
  | "camelCase"
  | "snake_case"
  | "kebab-case";

export function convertCase(input: string, caseType: CaseType): string {
  switch (caseType) {
    case "upper":
      return input.toUpperCase();
    case "lower":
      return input.toLowerCase();
    case "title":
      return toTitleCase(input);
    case "sentence":
      return toSentenceCase(input);
    case "camelCase":
      return toCamelCase(input);
    case "snake_case":
      return toSnakeCase(input);
    case "kebab-case":
      return toKebabCase(input);
    default:
      return input;
  }
}

function toTitleCase(str: string): string {
  return str.replace(
    /\w\S*/g,
    (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase()
  );
}

function toSentenceCase(str: string): string {
  return str
    .split(/([.!?]\s*)/)
    .map((segment, i) => {
      if (i % 2 === 0 && segment.length > 0) {
        return segment.charAt(0).toUpperCase() + segment.slice(1).toLowerCase();
      }
      return segment;
    })
    .join("");
}

function splitWords(str: string): string[] {
  return str
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_\-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function toCamelCase(str: string): string {
  const words = splitWords(str);
  return words
    .map((word, i) =>
      i === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join("");
}

function toSnakeCase(str: string): string {
  return splitWords(str)
    .map((w) => w.toLowerCase())
    .join("_");
}

function toKebabCase(str: string): string {
  return splitWords(str)
    .map((w) => w.toLowerCase())
    .join("-");
}
