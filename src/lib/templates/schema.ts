import { z } from "zod";

export const templateVariableSchema = z.object({
  key: z.string().min(1).max(50),
  value: z.string(),
  defaultValue: z.string().optional(),
});

export const templateSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  content: z.string().max(10000),
  variables: z.array(templateVariableSchema),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
