// lib/schemas/erpRecord.schema.ts
// Caixa > ERP — collection (one entry per transaction/tool/vendor). PRD §4.4.
import { z } from "zod";

export const ErpRecordFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),

  entry_name: z.string(),
  type: z.enum(["subscription", "one_time_expense", "revenue_source", "tool"]).optional(),
  amount: z.number().optional(),
  frequency: z.string().optional(),
  category: z.string().optional(),
  status: z.enum(["active", "cancelled", "pending"]).optional(),
  notes: z.string().optional(),
});

export type ErpRecordFrontmatter = z.infer<typeof ErpRecordFrontmatterSchema>;
