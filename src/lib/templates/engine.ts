import type { TemplateVariable } from "@/types/templates";
import { slugify } from "@/lib/transforms/slugify";
import { convertCase } from "@/lib/transforms/casing";
import { trimText } from "@/lib/transforms/whitespace";

type TemplateFn = (value: string) => string;

const WHITELISTED_FUNCTIONS: Record<string, TemplateFn> = {
  upper: (v) => convertCase(v, "upper"),
  lower: (v) => convertCase(v, "lower"),
  slug: (v) => slugify(v),
  trim: (v) => trimText(v),
  title: (v) => convertCase(v, "title"),
  sentence: (v) => convertCase(v, "sentence"),
  camel: (v) => convertCase(v, "camelCase"),
  snake: (v) => convertCase(v, "snake_case"),
  kebab: (v) => convertCase(v, "kebab-case"),
};

function getDateFormatted(format: string): string {
  const now = new Date();
  return format
    .replace("YYYY", String(now.getFullYear()))
    .replace("MM", String(now.getMonth() + 1).padStart(2, "0"))
    .replace("DD", String(now.getDate()).padStart(2, "0"))
    .replace("HH", String(now.getHours()).padStart(2, "0"))
    .replace("mm", String(now.getMinutes()).padStart(2, "0"));
}

export function renderTemplate(
  template: string,
  variables: TemplateVariable[]
): string {
  const varMap = new Map<string, string>();
  for (const v of variables) {
    varMap.set(v.key, v.value || v.defaultValue || "");
  }

  // Match {{fn(var)}}, {{date("format")}}, or {{var}}
  return template.replace(/\{\{(.+?)\}\}/g, (_match, expr: string) => {
    const trimmed = expr.trim();

    // date("format") pattern
    const dateMatch = trimmed.match(/^date\(["'](.+?)["']\)$/);
    if (dateMatch) {
      return getDateFormatted(dateMatch[1]);
    }

    // fn(var) pattern
    const fnMatch = trimmed.match(/^(\w+)\((\w+)\)$/);
    if (fnMatch) {
      const [, fnName, varName] = fnMatch;
      const fn = WHITELISTED_FUNCTIONS[fnName];
      if (fn) {
        const value = varMap.get(varName) ?? "";
        return fn(value);
      }
      return `{{${trimmed}}}`;
    }

    // Simple variable
    if (varMap.has(trimmed)) {
      return varMap.get(trimmed)!;
    }

    return `{{${trimmed}}}`;
  });
}

export function extractVariableKeys(template: string): string[] {
  const keys = new Set<string>();
  const regex = /\{\{(.+?)\}\}/g;
  let match;

  while ((match = regex.exec(template)) !== null) {
    const trimmed = match[1].trim();

    // Skip date() calls
    if (trimmed.match(/^date\(/)) continue;

    // fn(var) — extract var
    const fnMatch = trimmed.match(/^\w+\((\w+)\)$/);
    if (fnMatch) {
      keys.add(fnMatch[1]);
      continue;
    }

    // Simple variable
    if (/^\w+$/.test(trimmed)) {
      keys.add(trimmed);
    }
  }

  return Array.from(keys);
}
