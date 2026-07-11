// lib/schemas/perfilIdealDeCliente.schema.ts
// Direção > Perfil Ideal de Cliente — single-record. PRD §4.2.
import { z } from "zod";

export const PerfilIdealDeClienteFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),

  demographics: z.string().optional(),
  pains: z.array(z.string()).optional(),
  desires: z.array(z.string()).optional(),
  where_to_find_them: z.array(z.string()).optional(),
  buying_triggers: z.array(z.string()).optional(),
  objections: z.array(z.string()).optional(),

  anti_persona: z.string().optional(),
  willingness_to_pay_evidence: z.string().optional(),
  best_customer_example: z.string().optional(),
});

export type PerfilIdealDeClienteFrontmatter = z.infer<
  typeof PerfilIdealDeClienteFrontmatterSchema
>;
