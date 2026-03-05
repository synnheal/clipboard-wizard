import { v4 as uuidv4 } from "uuid";
import type { Macro } from "@/types/pipeline";

function createPreset(
  name: string,
  description: string,
  steps: { transformId: string; options: Record<string, unknown> }[]
): Macro {
  const now = new Date().toISOString();
  return {
    id: uuidv4(),
    name,
    description,
    steps: steps.map((s) => ({
      id: uuidv4(),
      transformId: s.transformId,
      options: s.options,
      enabled: true,
    })),
    createdAt: now,
    updatedAt: now,
  };
}

export function getPresetMacros(): Macro[] {
  return [
    createPreset("Clean list", "Trim, remove empty lines, deduplicate", [
      { transformId: "trim", options: { mode: "both" } },
      { transformId: "removeEmptyLines", options: {} },
      { transformId: "uniqueLines", options: { caseSensitive: false } },
    ]),
    createPreset("URL slug", "Trim, slugify, lowercase", [
      { transformId: "trim", options: { mode: "both" } },
      { transformId: "slugify", options: { separator: "-" } },
    ]),
    createPreset(
      "CSV column cleanup",
      "Normalize whitespace, trim, deduplicate",
      [
        { transformId: "normalizeWhitespace", options: {} },
        { transformId: "trim", options: { mode: "both" } },
        { transformId: "uniqueLines", options: { caseSensitive: false } },
      ]
    ),
  ];
}
