// lib/schemas/mapaDeProblemas.schema.ts
// Direção > Mapa de Problemas — collection (one entry per problem). PRD §4.2.
import { z } from "zod";

export const MapaDeProblemasFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),

  problem_title: z.string(),
  description: z.string().optional(),
  who_has_it: z.string().optional(),
  severity: z.enum(["low", "medium", "high"]).optional(),
  frequency: z.string().optional(),
  current_alternatives: z.string().optional(),
  priority_rank: z.number().optional(),
});

export type MapaDeProblemasFrontmatter = z.infer<typeof MapaDeProblemasFrontmatterSchema>;
