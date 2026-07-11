import { PageHeader } from "@/components/layout/PageHeader";
import { CollectionBrowser, type CollectionBrowserItem } from "@/components/content/CollectionBrowser";
import { getCollection } from "@/lib/content/read";
import { ErpRecordFrontmatterSchema, type ErpRecordFrontmatter } from "@/lib/schemas/erpRecord.schema";

const TYPE_LABELS: Record<string, string> = {
  subscription: "Assinatura",
  one_time_expense: "Despesa pontual",
  revenue_source: "Fonte de receita",
  tool: "Ferramenta",
};

function formatCurrency(value?: number): string {
  if (value === undefined) return "—";
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function Page() {
  const entries = getCollection<ErpRecordFrontmatter>(
    "caixa/erp",
    ErpRecordFrontmatterSchema
  );

  const items: CollectionBrowserItem[] = entries.map((entry) => ({
    key: entry.slug,
    title: entry.frontmatter.entry_name,
    metadata: [
      ...(entry.frontmatter.type
        ? [{ label: "Tipo", value: TYPE_LABELS[entry.frontmatter.type] }]
        : []),
      { label: "Valor", value: formatCurrency(entry.frontmatter.amount) },
    ],
    snippet: entry.frontmatter.notes,
    href: `/caixa/erp/${entry.slug}`,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="ERP"
        description="Ferramentas, transações e itens operacionais usados para gerir o negócio no dia a dia."
      />
      <CollectionBrowser
        routeSegment="erp"
        items={items}
        emptyTitle="Ainda sem registos de ERP"
        emptyDescription="Adiciona ferramentas/transações como ficheiros em content/caixa/erp."
      />
    </div>
  );
}
