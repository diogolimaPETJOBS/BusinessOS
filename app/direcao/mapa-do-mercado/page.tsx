import { PageHeader } from "@/components/layout/PageHeader";
import { CollectionBrowser, type CollectionBrowserItem } from "@/components/content/CollectionBrowser";
import { getCollection } from "@/lib/content/read";
import {
  MapaDoMercadoFrontmatterSchema,
  type MapaDoMercadoFrontmatter,
} from "@/lib/schemas/mapaDoMercado.schema";

const TYPE_LABELS: Record<string, string> = {
  segment: "Segmento",
  competitor: "Concorrente",
  trend: "Tendência",
};

export default function Page() {
  const entries = getCollection<MapaDoMercadoFrontmatter>(
    "direcao/mapa-do-mercado",
    MapaDoMercadoFrontmatterSchema
  );

  const items: CollectionBrowserItem[] = entries.map((entry) => ({
    key: entry.slug,
    title: entry.frontmatter.name,
    metadata: [
      { label: "Tipo", value: TYPE_LABELS[entry.frontmatter.type] ?? entry.frontmatter.type },
      ...(entry.frontmatter.size_estimate
        ? [{ label: "Tamanho", value: entry.frontmatter.size_estimate }]
        : []),
    ],
    snippet: entry.frontmatter.description,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mapa do Mercado"
        description="Segmentos, concorrentes e tendências do mercado em que o negócio opera."
      />
      <CollectionBrowser
        routeSegment="mapa-do-mercado"
        items={items}
        emptyTitle="Ainda sem entradas no mapa do mercado"
        emptyDescription="Adiciona segmentos, concorrentes ou tendências como ficheiros em content/direcao/mapa-do-mercado."
      />
    </div>
  );
}
