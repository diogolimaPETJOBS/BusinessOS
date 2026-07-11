// lib/schemas/mapaDoMercado.schema.ts
// Direção > Mapa do Mercado — collection (one entry per segment/competitor/trend). PRD §4.2.
import { z } from "zod";

export const MapaDoMercadoFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),

  name: z.string(),
  type: z.enum(["segment", "competitor", "trend"]),
  description: z.string().optional(),
  size_estimate: z.string().optional(),
  notes: z.string().optional(),
  source: z.string().optional(),
});

export type MapaDoMercadoFrontmatter = z.infer<typeof MapaDoMercadoFrontmatterSchema>;
