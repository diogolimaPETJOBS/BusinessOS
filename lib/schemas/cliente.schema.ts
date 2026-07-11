// lib/schemas/cliente.schema.ts
// Validação > Primeiros clientes — collection (one entry per customer/prospect). PRD §4.3.
import { z } from "zod";

export const ClienteFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),

  customer_name: z.string(),
  contact_info: z.string().optional(),
  status: z.enum(["prospect", "talked_to", "trial", "paying", "churned"]).optional(),
  key_quote: z.string().optional(),
  pains_confirmed: z.array(z.string()).optional(),
  next_step: z.string().optional(),
  last_contact_date: z.string().optional(),
});

export type ClienteFrontmatter = z.infer<typeof ClienteFrontmatterSchema>;
