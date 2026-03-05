import { z } from "zod";
import type { TransformDefinition } from "@/types/transforms";
import { slugify } from "./slugify";
import { convertCase } from "./casing";
import { trimText, normalizeWhitespace } from "./whitespace";
import {
  sortLines,
  uniqueLines,
  removeEmptyLines,
  reverseLines,
  shuffleLines,
} from "./lines";

export const transformRegistry: TransformDefinition[] = [
  {
    id: "trim",
    labelKey: "transforms.trim.label",
    descriptionKey: "transforms.trim.description",
    category: "whitespace",
    schema: z.object({
      mode: z.enum(["both", "start", "end"]).default("both"),
    }),
    apply: (input, opts) =>
      trimText(input, (opts.mode as "both" | "start" | "end") ?? "both"),
  },
  {
    id: "normalizeWhitespace",
    labelKey: "transforms.normalizeWhitespace.label",
    descriptionKey: "transforms.normalizeWhitespace.description",
    category: "whitespace",
    schema: z.object({}),
    apply: (input) => normalizeWhitespace(input),
  },
  {
    id: "upper",
    labelKey: "transforms.upper.label",
    descriptionKey: "transforms.upper.description",
    category: "casing",
    schema: z.object({}),
    apply: (input) => convertCase(input, "upper"),
  },
  {
    id: "lower",
    labelKey: "transforms.lower.label",
    descriptionKey: "transforms.lower.description",
    category: "casing",
    schema: z.object({}),
    apply: (input) => convertCase(input, "lower"),
  },
  {
    id: "title",
    labelKey: "transforms.titleCase.label",
    descriptionKey: "transforms.titleCase.description",
    category: "casing",
    schema: z.object({}),
    apply: (input) => convertCase(input, "title"),
  },
  {
    id: "sentence",
    labelKey: "transforms.sentence.label",
    descriptionKey: "transforms.sentence.description",
    category: "casing",
    schema: z.object({}),
    apply: (input) => convertCase(input, "sentence"),
  },
  {
    id: "camelCase",
    labelKey: "transforms.camelCase.label",
    descriptionKey: "transforms.camelCase.description",
    category: "casing",
    schema: z.object({}),
    apply: (input) => convertCase(input, "camelCase"),
  },
  {
    id: "snake_case",
    labelKey: "transforms.snake_case.label",
    descriptionKey: "transforms.snake_case.description",
    category: "casing",
    schema: z.object({}),
    apply: (input) => convertCase(input, "snake_case"),
  },
  {
    id: "kebab-case",
    labelKey: "transforms.kebab-case.label",
    descriptionKey: "transforms.kebab-case.description",
    category: "casing",
    schema: z.object({}),
    apply: (input) => convertCase(input, "kebab-case"),
  },
  {
    id: "slugify",
    labelKey: "transforms.slugify.label",
    descriptionKey: "transforms.slugify.description",
    category: "slugify",
    schema: z.object({
      separator: z.string().default("-"),
    }),
    apply: (input, opts) =>
      slugify(input, { separator: (opts.separator as string) ?? "-" }),
  },
  {
    id: "sortLines",
    labelKey: "transforms.sortLines.label",
    descriptionKey: "transforms.sortLines.description",
    category: "lines",
    schema: z.object({
      order: z.enum(["asc", "desc"]).default("asc"),
      caseSensitive: z.boolean().default(false),
    }),
    apply: (input, opts) =>
      sortLines(input, {
        order: (opts.order as "asc" | "desc") ?? "asc",
        caseSensitive: (opts.caseSensitive as boolean) ?? false,
      }),
  },
  {
    id: "uniqueLines",
    labelKey: "transforms.uniqueLines.label",
    descriptionKey: "transforms.uniqueLines.description",
    category: "lines",
    schema: z.object({
      caseSensitive: z.boolean().default(false),
    }),
    apply: (input, opts) =>
      uniqueLines(input, {
        caseSensitive: (opts.caseSensitive as boolean) ?? false,
      }),
  },
  {
    id: "removeEmptyLines",
    labelKey: "transforms.removeEmptyLines.label",
    descriptionKey: "transforms.removeEmptyLines.description",
    category: "lines",
    schema: z.object({}),
    apply: (input) => removeEmptyLines(input),
  },
  {
    id: "reverseLines",
    labelKey: "transforms.reverseLines.label",
    descriptionKey: "transforms.reverseLines.description",
    category: "lines",
    schema: z.object({}),
    apply: (input) => reverseLines(input),
  },
  {
    id: "shuffleLines",
    labelKey: "transforms.shuffleLines.label",
    descriptionKey: "transforms.shuffleLines.description",
    category: "lines",
    schema: z.object({}),
    apply: (input) => shuffleLines(input),
  },
];

export function getTransform(id: string): TransformDefinition | undefined {
  return transformRegistry.find((t) => t.id === id);
}

export function getTransformsByCategory(
  category: TransformDefinition["category"]
): TransformDefinition[] {
  return transformRegistry.filter((t) => t.category === category);
}
