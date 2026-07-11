"use server";

import { revalidatePath } from "next/cache";

import { getEntity } from "@/lib/content/read";
import { saveEntity } from "@/lib/content/write";
import {
  TeseDeValorFrontmatterSchema,
  type TeseDeValorFrontmatter,
} from "@/lib/schemas/teseDeValor.schema";

const RELATIVE_PATH = "direcao/tese-de-valor.md";

export interface SaveTeseDeValorInput {
  belief_statement: string;
  why_now: string;
  unfair_advantage: string;
  key_assumptions: string[];
  risks: string[];
  evidence_for_belief: string;
  who_disagrees: string;
  what_would_change_your_mind: string;
  body: string;
}

export async function saveTeseDeValor(input: SaveTeseDeValorInput): Promise<void> {
  const existing = getEntity<TeseDeValorFrontmatter>(
    RELATIVE_PATH,
    TeseDeValorFrontmatterSchema
  );
  const now = new Date().toISOString();

  const frontmatter: TeseDeValorFrontmatter = {
    schemaVersion: 1,
    title: existing?.frontmatter.title ?? "Tese de Valor",
    createdAt: existing?.frontmatter.createdAt ?? now,
    updatedAt: now,
    belief_statement: input.belief_statement || undefined,
    why_now: input.why_now || undefined,
    unfair_advantage: input.unfair_advantage || undefined,
    key_assumptions: input.key_assumptions.length > 0 ? input.key_assumptions : undefined,
    risks: input.risks.length > 0 ? input.risks : undefined,
    evidence_for_belief: input.evidence_for_belief || undefined,
    who_disagrees: input.who_disagrees || undefined,
    what_would_change_your_mind: input.what_would_change_your_mind || undefined,
  };

  const parsed = TeseDeValorFrontmatterSchema.parse(frontmatter);
  saveEntity(RELATIVE_PATH, parsed, input.body);

  revalidatePath("/direcao/tese-de-valor");
  revalidatePath("/");
}
