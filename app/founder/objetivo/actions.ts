"use server";

import { revalidatePath } from "next/cache";

import { getEntity } from "@/lib/content/read";
import { saveEntity } from "@/lib/content/write";
import {
  ObjetivoFrontmatterSchema,
  type ObjetivoFrontmatter,
} from "@/lib/schemas/objetivo.schema";

const RELATIVE_PATH = "founder/objetivo.md";

export interface SaveObjetivoInput {
  mission: string;
  vision: string;
  north_star_metric: string;
  values: string[];
  time_horizon: string;
  problem_you_solve: string;
  why_you: string;
  success_looks_like: string;
  body: string;
}

export async function saveObjetivo(input: SaveObjetivoInput): Promise<void> {
  const existing = getEntity<ObjetivoFrontmatter>(
    RELATIVE_PATH,
    ObjetivoFrontmatterSchema
  );
  const now = new Date().toISOString();

  const frontmatter: ObjetivoFrontmatter = {
    schemaVersion: 1,
    title: existing?.frontmatter.title ?? "Objetivo",
    createdAt: existing?.frontmatter.createdAt ?? now,
    updatedAt: now,
    mission: input.mission || undefined,
    vision: input.vision || undefined,
    north_star_metric: input.north_star_metric || undefined,
    values: input.values.length > 0 ? input.values : undefined,
    time_horizon: input.time_horizon || undefined,
    problem_you_solve: input.problem_you_solve || undefined,
    why_you: input.why_you || undefined,
    success_looks_like: input.success_looks_like || undefined,
  };

  const parsed = ObjetivoFrontmatterSchema.parse(frontmatter);
  saveEntity(RELATIVE_PATH, parsed, input.body);

  revalidatePath("/founder/objetivo");
  revalidatePath("/");
}
