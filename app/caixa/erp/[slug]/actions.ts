"use server";

import { revalidatePath } from "next/cache";

import { getEntity } from "@/lib/content/read";
import { saveEntity } from "@/lib/content/write";
import { sanitizeSlugSegment } from "@/lib/content/paths";
import { ErpRecordFrontmatterSchema, type ErpRecordFrontmatter } from "@/lib/schemas/erpRecord.schema";

export interface SaveErpRecordInput {
  slug: string;
  entry_name: string;
  type: "subscription" | "one_time_expense" | "revenue_source" | "tool" | "";
  amount: number | "";
  frequency: string;
  category: string;
  status: "active" | "cancelled" | "pending" | "";
  notes: string;
  body: string;
}

export async function saveErpRecord(input: SaveErpRecordInput): Promise<void> {
  const safeSlug = sanitizeSlugSegment(input.slug);
  const relativePath = `caixa/erp/${safeSlug}.md`;

  const existing = getEntity<ErpRecordFrontmatter>(relativePath, ErpRecordFrontmatterSchema);
  const now = new Date().toISOString();

  const frontmatter: ErpRecordFrontmatter = {
    schemaVersion: 1,
    title: existing?.frontmatter.title ?? input.entry_name,
    createdAt: existing?.frontmatter.createdAt ?? now,
    updatedAt: now,
    entry_name: input.entry_name,
    type: input.type || undefined,
    amount: input.amount === "" ? undefined : input.amount,
    frequency: input.frequency || undefined,
    category: input.category || undefined,
    status: input.status || undefined,
    notes: input.notes || undefined,
  };

  const parsed = ErpRecordFrontmatterSchema.parse(frontmatter);
  saveEntity(relativePath, parsed, input.body);

  revalidatePath(`/caixa/erp/${safeSlug}`);
  revalidatePath("/caixa/erp");
  revalidatePath("/");
}
