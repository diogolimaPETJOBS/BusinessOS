// lib/schemas/teseDeValor.schema.ts
// Direção > Tese de Valor — single-record. PRD §4.2.
import { z } from "zod";

export const TeseDeValorFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),

  belief_statement: z.string().optional(),
  why_now: z.string().optional(),
  unfair_advantage: z.string().optional(),
  key_assumptions: z.array(z.string()).optional(),
  risks: z.array(z.string()).optional(),

  evidence_for_belief: z.string().optional(),
  who_disagrees: z.string().optional(),
  what_would_change_your_mind: z.string().optional(),
});

export type TeseDeValorFrontmatter = z.infer<typeof TeseDeValorFrontmatterSchema>;
