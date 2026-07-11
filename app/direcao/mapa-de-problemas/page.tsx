import { PageHeader } from "@/components/layout/PageHeader";
import { CollectionBrowser, type CollectionBrowserItem } from "@/components/content/CollectionBrowser";
import { getCollection } from "@/lib/content/read";
import {
  MapaDeProblemasFrontmatterSchema,
  type MapaDeProblemasFrontmatter,
} from "@/lib/schemas/mapaDeProblemas.schema";

const SEVERITY_LABELS: Record<string, string> = {
  low: "Baixa",
  medium: "Média",
  high: "Alta",
};

export default function Page() {
  const entries = getCollection<MapaDeProblemasFrontmatter>(
    "direcao/mapa-de-problemas",
    MapaDeProblemasFrontmatterSchema
  );

  const items: CollectionBrowserItem[] = entries
    .slice()
    .sort((a, b) => (a.frontmatter.priority_rank ?? 999) - (b.frontmatter.priority_rank ?? 999))
    .map((entry) => ({
      key: entry.slug,
      title: entry.frontmatter.problem_title,
      metadata: [
        ...(entry.frontmatter.severity
          ? [{ label: "Severidade", value: SEVERITY_LABELS[entry.frontmatter.severity] }]
          : []),
        ...(entry.frontmatter.priority_rank !== undefined
          ? [{ label: "Prioridade", value: String(entry.frontmatter.priority_rank) }]
          : []),
      ],
      snippet: entry.frontmatter.description,
    }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mapa de Problemas"
        description="Catálogo dos problemas que o negócio poderia resolver, para priorizar qual perseguir."
      />
      <CollectionBrowser
        routeSegment="mapa-de-problemas"
        items={items}
        emptyTitle="Ainda sem problemas mapeados"
        emptyDescription="Adiciona problemas como ficheiros em content/direcao/mapa-de-problemas."
      />
    </div>
  );
}
