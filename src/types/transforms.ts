import { z } from "zod";

export interface TransformOption {
  id: string;
  labelKey: string;
  type: "select" | "boolean" | "string" | "number";
  default: string | boolean | number;
  options?: { value: string; labelKey: string }[];
}

export interface TransformDefinition {
  id: string;
  labelKey: string;
  descriptionKey: string;
  category: "casing" | "whitespace" | "lines" | "slugify";
  schema: z.ZodType;
  apply: (input: string, options: Record<string, unknown>) => string;
}

export interface TransformResult {
  success: boolean;
  output: string;
  error?: string;
  duration: number;
}
