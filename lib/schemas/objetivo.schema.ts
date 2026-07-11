// lib/schemas/objetivo.schema.ts
// Founder > Objetivo — single-record. PRD §4.1.
import { z } from "zod";

export const ObjetivoFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),

  mission: z.string().optional(),
  vision: z.string().optional(),
  north_star_metric: z.string().optional(),
  values: z.array(z.string()).optional(),
  time_horizon: z.string().optional(),

  problem_you_solve: z.string().optional(),
  why_you: z.string().optional(),
  success_looks_like: z.string().optional(),
});

export type ObjetivoFrontmatter = z.infer<typeof ObjetivoFrontmatterSchema>;
