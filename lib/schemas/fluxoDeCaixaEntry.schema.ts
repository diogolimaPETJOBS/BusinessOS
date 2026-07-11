// lib/schemas/fluxoDeCaixaEntry.schema.ts
// Caixa > Fluxo de Caixa — collection, one file per month (spec §3.1 default recommendation).
// Each file holds a `period` plus an `entries: []` array of individual cash movements,
// plus optional rollup fields that may be computed from `entries` rather than hand-entered.
import { z } from "zod";

const CashEntrySchema = z.object({
  description: z.string(),
  amount: z.number(),
  type: z.enum(["income", "expense"]),
  date: z.string().optional(),
});

export const FluxoDeCaixaEntryFrontmatterSchema = z.object({
  schemaVersion: z.literal(1),
  title: z.string(),
  updatedAt: z.string(),
  createdAt: z.string(),

  period: z.string(), // e.g. "2026-07"
  entries: z.array(CashEntrySchema).optional(),

  // Rollups — optional since they may be derived/computed from `entries` rather
  // than stored directly.
  monthly_revenue: z.number().optional(),
  monthly_expenses: z.number().optional(),
  net_cash_flow: z.number().optional(),
  cash_balance: z.number().optional(),
  runway_months: z.number().optional(),
  notes: z.string().optional(),
});

export type FluxoDeCaixaEntryFrontmatter = z.infer<
  typeof FluxoDeCaixaEntryFrontmatterSchema
>;
