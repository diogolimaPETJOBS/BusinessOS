"use server";

import { revalidatePath } from "next/cache";

import { getEntity } from "@/lib/content/read";
import { saveEntity } from "@/lib/content/write";
import {
  EstiloDeVidaFrontmatterSchema,
  type EstiloDeVidaFrontmatter,
} from "@/lib/schemas/estiloDeVida.schema";

const RELATIVE_PATH = "founder/estilo-de-vida.md";

export interface SaveEstiloDeVidaInput {
  desired_income_monthly: number | "";
  desired_work_hours_per_week: number | "";
  location_preference: string;
  non_negotiables: string[];
  energizers: string[];
  drainers: string[];
  dealbreaker_scenario: string;
  support_system: string;
  financial_runway_personal: string;
  body: string;
}

export async function saveEstiloDeVida(input: SaveEstiloDeVidaInput): Promise<void> {
  const existing = getEntity<EstiloDeVidaFrontmatter>(
    RELATIVE_PATH,
    EstiloDeVidaFrontmatterSchema
  );
  const now = new Date().toISOString();

  const frontmatter: EstiloDeVidaFrontmatter = {
    schemaVersion: 1,
    title: existing?.frontmatter.title ?? "Estilo de Vida",
    createdAt: existing?.frontmatter.createdAt ?? now,
    updatedAt: now,
    desired_income_monthly:
      input.desired_income_monthly === "" ? undefined : input.desired_income_monthly,
    desired_work_hours_per_week:
      input.desired_work_hours_per_week === ""
        ? undefined
        : input.desired_work_hours_per_week,
    location_preference: input.location_preference || undefined,
    non_negotiables: input.non_negotiables.length > 0 ? input.non_negotiables : undefined,
    energizers: input.energizers.length > 0 ? input.energizers : undefined,
    drainers: input.drainers.length > 0 ? input.drainers : undefined,
    dealbreaker_scenario: input.dealbreaker_scenario || undefined,
    support_system: input.support_system || undefined,
    financial_runway_personal: input.financial_runway_personal || undefined,
  };

  const parsed = EstiloDeVidaFrontmatterSchema.parse(frontmatter);
  saveEntity(RELATIVE_PATH, parsed, input.body);

  revalidatePath("/founder/estilo-de-vida");
  revalidatePath("/");
}
