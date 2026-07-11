"use server";

import { revalidatePath } from "next/cache";

import { getEntity } from "@/lib/content/read";
import { saveEntity } from "@/lib/content/write";
import {
  PerfilIdealDeClienteFrontmatterSchema,
  type PerfilIdealDeClienteFrontmatter,
} from "@/lib/schemas/perfilIdealDeCliente.schema";

const RELATIVE_PATH = "direcao/perfil-ideal-de-cliente.md";

export interface SavePerfilInput {
  demographics: string;
  pains: string[];
  desires: string[];
  where_to_find_them: string[];
  buying_triggers: string[];
  objections: string[];
  anti_persona: string;
  willingness_to_pay_evidence: string;
  best_customer_example: string;
  body: string;
}

export async function savePerfilIdealDeCliente(input: SavePerfilInput): Promise<void> {
  const existing = getEntity<PerfilIdealDeClienteFrontmatter>(
    RELATIVE_PATH,
    PerfilIdealDeClienteFrontmatterSchema
  );
  const now = new Date().toISOString();

  const frontmatter: PerfilIdealDeClienteFrontmatter = {
    schemaVersion: 1,
    title: existing?.frontmatter.title ?? "Perfil Ideal de Cliente",
    createdAt: existing?.frontmatter.createdAt ?? now,
    updatedAt: now,
    demographics: input.demographics || undefined,
    pains: input.pains.length > 0 ? input.pains : undefined,
    desires: input.desires.length > 0 ? input.desires : undefined,
    where_to_find_them:
      input.where_to_find_them.length > 0 ? input.where_to_find_them : undefined,
    buying_triggers:
      input.buying_triggers.length > 0 ? input.buying_triggers : undefined,
    objections: input.objections.length > 0 ? input.objections : undefined,
    anti_persona: input.anti_persona || undefined,
    willingness_to_pay_evidence: input.willingness_to_pay_evidence || undefined,
    best_customer_example: input.best_customer_example || undefined,
  };

  const parsed = PerfilIdealDeClienteFrontmatterSchema.parse(frontmatter);
  saveEntity(RELATIVE_PATH, parsed, input.body);

  revalidatePath("/direcao/perfil-ideal-de-cliente");
  revalidatePath("/");
}
