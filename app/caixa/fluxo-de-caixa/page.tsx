import { PageHeader } from "@/components/layout/PageHeader";
import { CollectionBrowser, type CollectionBrowserItem } from "@/components/content/CollectionBrowser";
import { getCollection } from "@/lib/content/read";
import {
  FluxoDeCaixaEntryFrontmatterSchema,
  type FluxoDeCaixaEntryFrontmatter,
} from "@/lib/schemas/fluxoDeCaixaEntry.schema";

function formatCurrency(value?: number): string {
  if (value === undefined) return "—";
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function Page() {
  const entries = getCollection<FluxoDeCaixaEntryFrontmatter>(
    "caixa/fluxo-de-caixa",
    FluxoDeCaixaEntryFrontmatterSchema
  );

  const sortedByPeriod = entries
    .slice()
    .sort((a, b) => b.frontmatter.period.localeCompare(a.frontmatter.period));
  const latest = sortedByPeriod[0];

  const items: CollectionBrowserItem[] = sortedByPeriod.map((entry) => ({
    key: entry.slug,
    title: entry.frontmatter.title,
    metadata: [
      { label: "Receita", value: formatCurrency(entry.frontmatter.monthly_revenue) },
      { label: "Saldo", value: formatCurrency(entry.frontmatter.cash_balance) },
    ],
    snippet: entry.frontmatter.notes,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fluxo de Caixa"
        description="Dinheiro que entra, dinheiro que sai e o runway do negócio, mês a mês."
      />

      {latest ? (
        <section className="grid grid-cols-2 gap-4 rounded-lg border border-border bg-card p-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-muted-foreground">Período mais recente</p>
            <p className="text-base font-medium text-foreground">{latest.frontmatter.period}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Saldo em caixa</p>
            <p className="text-base font-medium text-foreground">
              {formatCurrency(latest.frontmatter.cash_balance)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Fluxo líquido</p>
            <p className="text-base font-medium text-foreground">
              {formatCurrency(latest.frontmatter.net_cash_flow)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Runway</p>
            <p className="text-base font-medium text-foreground">
              {latest.frontmatter.runway_months !== undefined
                ? `${latest.frontmatter.runway_months} meses`
                : "—"}
            </p>
          </div>
        </section>
      ) : null}

      <CollectionBrowser
        routeSegment="fluxo-de-caixa"
        items={items}
        emptyTitle="Ainda sem registos de fluxo de caixa"
        emptyDescription="Adiciona meses como ficheiros em content/caixa/fluxo-de-caixa."
      />
    </div>
  );
}
