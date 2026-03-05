import { z } from "zod";

export const pipelineStepSchema = z.object({
  id: z.string().uuid(),
  transformId: z.string(),
  options: z.record(z.string(), z.unknown()),
  enabled: z.boolean().default(true),
});

export const macroSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  steps: z.array(pipelineStepSchema),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const macroExportSchema = z.object({
  version: z.literal(1),
  macros: z.array(macroSchema),
});
