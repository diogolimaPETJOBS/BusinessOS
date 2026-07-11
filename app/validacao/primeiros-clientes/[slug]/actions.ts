"use server";

import { revalidatePath } from "next/cache";

import { getEntity } from "@/lib/content/read";
import { saveEntity } from "@/lib/content/write";
import { sanitizeSlugSegment } from "@/lib/content/paths";
import { ClienteFrontmatterSchema, type ClienteFrontmatter } from "@/lib/schemas/cliente.schema";

export interface SaveClienteInput {
  slug: string;
  customer_name: string;
  contact_info: string;
  status: "prospect" | "talked_to" | "trial" | "paying" | "churned" | "";
  key_quote: string;
  pains_confirmed: string[];
  next_step: string;
  last_contact_date: string;
  body: string;
}

export async function saveCliente(input: SaveClienteInput): Promise<void> {
  const safeSlug = sanitizeSlugSegment(input.slug);
  const relativePath = `validacao/primeiros-clientes/${safeSlug}.md`;

  const existing = getEntity<ClienteFrontmatter>(relativePath, ClienteFrontmatterSchema);
  const now = new Date().toISOString();

  const frontmatter: ClienteFrontmatter = {
    schemaVersion: 1,
    title: existing?.frontmatter.title ?? input.customer_name,
    createdAt: existing?.frontmatter.createdAt ?? now,
    updatedAt: now,
    customer_name: input.customer_name,
    contact_info: input.contact_info || undefined,
    status: input.status || undefined,
    key_quote: input.key_quote || undefined,
    pains_confirmed: input.pains_confirmed.length > 0 ? input.pains_confirmed : undefined,
    next_step: input.next_step || undefined,
    last_contact_date: input.last_contact_date || undefined,
  };

  const parsed = ClienteFrontmatterSchema.parse(frontmatter);
  saveEntity(relativePath, parsed, input.body);

  revalidatePath(`/validacao/primeiros-clientes/${safeSlug}`);
  revalidatePath("/validacao/primeiros-clientes");
  revalidatePath("/");
}
