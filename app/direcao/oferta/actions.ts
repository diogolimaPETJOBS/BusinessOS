"use server";

import { revalidatePath } from "next/cache";

import { getEntity } from "@/lib/content/read";
import { saveEntity } from "@/lib/content/write";
import { OfertaFrontmatterSchema, type OfertaFrontmatter } from "@/lib/schemas/oferta.schema";

const RELATIVE_PATH = "direcao/oferta.md";

export interface SaveOfertaDefinitionInput {
  offer_name: string;
  promise: string;
  deliverables: string[];
  price: string;
  pricing_model: string;
  positioning_statement: string;
  status: "draft" | "active" | "retired" | "";
  alternative_considered: string;
  biggest_objection_unsolved: string;
  kill_criteria: string;
  body: string;
}

/**
 * Saves only the Direção (definition) fields of the shared Oferta entity.
 * Reads the current file first so Validação's fields (validation_status,
 * confidence_level, experiments, evidence_notes) are preserved untouched —
 * read-modify-write per spec §8.2, never a blind overwrite.
 */
export async function saveOfertaDefinition(
  input: SaveOfertaDefinitionInput
): Promise<void> {
  const existing = getEntity<OfertaFrontmatter>(RELATIVE_PATH, OfertaFrontmatterSchema);
  const now = new Date().toISOString();

  const frontmatter: OfertaFrontmatter = {
    schemaVersion: 1,
    title: existing?.frontmatter.title ?? "Oferta",
    createdAt: existing?.frontmatter.createdAt ?? now,
    updatedAt: now,
    offer_name: input.offer_name || undefined,
    promise: input.promise || undefined,
    deliverables: input.deliverables.length > 0 ? input.deliverables : undefined,
    price: input.price || undefined,
    pricing_model: input.pricing_model || undefined,
    positioning_statement: input.positioning_statement || undefined,
    status: input.status || undefined,
    alternative_considered: input.alternative_considered || undefined,
    biggest_objection_unsolved: input.biggest_objection_unsolved || undefined,
    kill_criteria: input.kill_criteria || undefined,
    // preserve Validação fields untouched
    validation_status: existing?.frontmatter.validation_status,
    confidence_level: existing?.frontmatter.confidence_level,
    experiments: existing?.frontmatter.experiments,
    evidence_notes: existing?.frontmatter.evidence_notes,
  };

  const parsed = OfertaFrontmatterSchema.parse(frontmatter);
  saveEntity(RELATIVE_PATH, parsed, input.body);

  revalidatePath("/direcao/oferta");
  revalidatePath("/validacao/oferta");
  revalidatePath("/");
}
