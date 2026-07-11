"use server";

import { revalidatePath } from "next/cache";

import { getEntity } from "@/lib/content/read";
import { saveEntity } from "@/lib/content/write";
import { OfertaFrontmatterSchema, type OfertaFrontmatter } from "@/lib/schemas/oferta.schema";

const RELATIVE_PATH = "direcao/oferta.md";

export interface SaveOfertaValidationInput {
  validation_status: "untested" | "testing" | "validated" | "invalidated" | "";
  confidence_level: "low" | "medium" | "high" | "";
  evidence_notes: string;
}

/**
 * Saves only the Validação (validation-context) fields of the shared Oferta
 * entity. Reads the current file first so the Direção definition fields
 * (offer_name, promise, deliverables, price, ...) and existing `experiments`
 * are preserved untouched — read-modify-write per spec §8.2.
 */
export async function saveOfertaValidation(
  input: SaveOfertaValidationInput
): Promise<void> {
  const existing = getEntity<OfertaFrontmatter>(RELATIVE_PATH, OfertaFrontmatterSchema);
  const now = new Date().toISOString();

  const frontmatter: OfertaFrontmatter = {
    schemaVersion: 1,
    title: existing?.frontmatter.title ?? "Oferta",
    createdAt: existing?.frontmatter.createdAt ?? now,
    updatedAt: now,
    // preserve Direção definition fields untouched
    offer_name: existing?.frontmatter.offer_name,
    promise: existing?.frontmatter.promise,
    deliverables: existing?.frontmatter.deliverables,
    price: existing?.frontmatter.price,
    pricing_model: existing?.frontmatter.pricing_model,
    positioning_statement: existing?.frontmatter.positioning_statement,
    status: existing?.frontmatter.status,
    // editable here
    validation_status: input.validation_status || undefined,
    confidence_level: input.confidence_level || undefined,
    evidence_notes: input.evidence_notes || undefined,
    experiments: existing?.frontmatter.experiments,
  };

  const parsed = OfertaFrontmatterSchema.parse(frontmatter);
  saveEntity(RELATIVE_PATH, parsed, existing?.body ?? "");

  revalidatePath("/validacao/oferta");
  revalidatePath("/direcao/oferta");
  revalidatePath("/");
}
