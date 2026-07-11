// lib/schemas/oferta.schema.ts
// Direção > Oferta (definition) AND Validação > Oferta (validation context) — shared entity.
// Both routes read/write the same content/direcao/oferta.md file (spec §2, PRD §4.2 + §4.3),
// so this single schema merges the Direção definition fields with the Validação validation
// fields rather than forking into two schemas.
import { z } from "zod";

const ExperimentSchema = z.object({
  name: z.string().optional(),
  hypothesis: z.string().optional(),
  method: z.string().optional(),
  result: z.string().optional(),
  date: z.string().optional(),
});

export const OfertaFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),

  // --- Direção: offer definition ---
  offer_name: z.string().optional(),
  promise: z.string().optional(),
  deliverables: z.array(z.string()).optional(),
  // Price is intentionally loose (string or number) — currency formatting/parsing
  // is the caller's (UI/agent's) concern, not the schema's.
  price: z.union([z.string(), z.number()]).optional(),
  pricing_model: z.string().optional(),
  positioning_statement: z.string().optional(),
  status: z.enum(["draft", "active", "retired"]).optional(),
  alternative_considered: z.string().optional(),
  biggest_objection_unsolved: z.string().optional(),
  kill_criteria: z.string().optional(),

  // --- Validação: validation status ---
  validation_status: z.enum(["untested", "testing", "validated", "invalidated"]).optional(),
  confidence_level: z.enum(["low", "medium", "high"]).optional(),
  experiments: z.array(ExperimentSchema).optional(),
  evidence_notes: z.string().optional(),
});

export type OfertaFrontmatter = z.infer<typeof OfertaFrontmatterSchema>;
