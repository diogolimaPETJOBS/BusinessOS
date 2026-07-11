import { PageHeader } from "@/components/layout/PageHeader";
import { CollectionBrowser, type CollectionBrowserItem } from "@/components/content/CollectionBrowser";
import { getCollection } from "@/lib/content/read";
import { ClienteFrontmatterSchema, type ClienteFrontmatter } from "@/lib/schemas/cliente.schema";

const STATUS_LABELS: Record<string, string> = {
  prospect: "Prospect",
  talked_to: "Conversámos",
  trial: "Em trial",
  paying: "Pagante",
  churned: "Churned",
};

export default function Page() {
  const entries = getCollection<ClienteFrontmatter>(
    "validacao/primeiros-clientes",
    ClienteFrontmatterSchema
  );

  const items: CollectionBrowserItem[] = entries.map((entry) => ({
    key: entry.slug,
    title: entry.frontmatter.customer_name,
    metadata: [
      ...(entry.frontmatter.status
        ? [{ label: "Estado", value: STATUS_LABELS[entry.frontmatter.status] }]
        : []),
      ...(entry.frontmatter.last_contact_date
        ? [{ label: "Último contacto", value: entry.frontmatter.last_contact_date }]
        : []),
    ],
    snippet: entry.frontmatter.key_quote,
    href: `/validacao/primeiros-clientes/${entry.slug}`,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Primeiros clientes"
        description="Os primeiros clientes e prospects reais — quem são, o que aprendemos, e o seu estado."
      />
      <CollectionBrowser
        routeSegment="primeiros-clientes"
        items={items}
        emptyTitle="Ainda sem clientes registados"
        emptyDescription="Adiciona clientes/prospects como ficheiros em content/validacao/primeiros-clientes."
      />
    </div>
  );
}
