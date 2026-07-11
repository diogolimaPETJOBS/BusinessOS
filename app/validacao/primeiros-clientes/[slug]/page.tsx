import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/PageHeader";
import { getEntity } from "@/lib/content/read";
import { ClienteFrontmatterSchema, type ClienteFrontmatter } from "@/lib/schemas/cliente.schema";

import { ClienteForm } from "./ClienteForm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const entity = getEntity<ClienteFrontmatter>(
    `validacao/primeiros-clientes/${slug}.md`,
    ClienteFrontmatterSchema
  );

  if (!entity) {
    notFound();
  }

  const fm = entity.frontmatter;

  return (
    <div className="space-y-6">
      <PageHeader title={fm.customer_name} description="Registo de cliente/prospect em Primeiros clientes." />
      <ClienteForm
        slug={slug}
        initial={{
          customer_name: fm.customer_name,
          contact_info: fm.contact_info ?? "",
          status: fm.status ?? "",
          key_quote: fm.key_quote ?? "",
          pains_confirmed: fm.pains_confirmed ?? [],
          next_step: fm.next_step ?? "",
          last_contact_date: fm.last_contact_date ?? "",
          body: entity.body,
        }}
      />
    </div>
  );
}
