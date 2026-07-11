// lib/schemas/estiloDeVida.schema.ts
// Founder > Estilo de vida — single-record. PRD §4.1.
import { z } from "zod";

export const EstiloDeVidaFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),

  desired_income_monthly: z.number().optional(),
  desired_work_hours_per_week: z.number().optional(),
  location_preference: z.string().optional(),
  non_negotiables: z.array(z.string()).optional(),
  energizers: z.array(z.string()).optional(),
  drainers: z.array(z.string()).optional(),

  dealbreaker_scenario: z.string().optional(),
  support_system: z.string().optional(),
  financial_runway_personal: z.string().optional(),
});

export type EstiloDeVidaFrontmatter = z.infer<typeof EstiloDeVidaFrontmatterSchema>;
