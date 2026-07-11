import { PageHeader } from "@/components/layout/PageHeader";
import { SectionSummaryWidget } from "@/components/dashboard/SectionSummaryWidget";
import { RecentActivityWidget } from "@/components/dashboard/RecentActivityWidget";
import { getEntity, getCollection } from "@/lib/content/read";

import { ObjetivoFrontmatterSchema, type ObjetivoFrontmatter } from "@/lib/schemas/objetivo.schema";
import {
  EstiloDeVidaFrontmatterSchema,
  type EstiloDeVidaFrontmatter,
} from "@/lib/schemas/estiloDeVida.schema";
import {
  MapaDoMercadoFrontmatterSchema,
  type MapaDoMercadoFrontmatter,
} from "@/lib/schemas/mapaDoMercado.schema";
import {
  MapaDeProblemasFrontmatterSchema,
  type MapaDeProblemasFrontmatter,
} from "@/lib/schemas/mapaDeProblemas.schema";
import {
  PerfilIdealDeClienteFrontmatterSchema,
  type PerfilIdealDeClienteFrontmatter,
} from "@/lib/schemas/perfilIdealDeCliente.schema";
import {
  TeseDeValorFrontmatterSchema,
  type TeseDeValorFrontmatter,
} from "@/lib/schemas/teseDeValor.schema";
import { OfertaFrontmatterSchema, type OfertaFrontmatter } from "@/lib/schemas/oferta.schema";
import { ClienteFrontmatterSchema, type ClienteFrontmatter } from "@/lib/schemas/cliente.schema";
import {
  FluxoDeCaixaEntryFrontmatterSchema,
  type FluxoDeCaixaEntryFrontmatter,
} from "@/lib/schemas/fluxoDeCaixaEntry.schema";
import { ErpRecordFrontmatterSchema, type ErpRecordFrontmatter } from "@/lib/schemas/erpRecord.schema";

interface ActivityEntry {
  title: string;
  updatedAt: string;
  href: string;
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

export default function Home() {
  // --- Founder ---
  const objetivo = getEntity<ObjetivoFrontmatter>("founder/objetivo.md", ObjetivoFrontmatterSchema);
  const estiloDeVida = getEntity<EstiloDeVidaFrontmatter>(
    "founder/estilo-de-vida.md",
    EstiloDeVidaFrontmatterSchema
  );

  // --- Direção ---
  const mapaDoMercado = getCollection<MapaDoMercadoFrontmatter>(
    "direcao/mapa-do-mercado",
    MapaDoMercadoFrontmatterSchema
  );
  const mapaDeProblemas = getCollection<MapaDeProblemasFrontmatter>(
    "direcao/mapa-de-problemas",
    MapaDeProblemasFrontmatterSchema
  );
  const perfilIdealDeCliente = getEntity<PerfilIdealDeClienteFrontmatter>(
    "direcao/perfil-ideal-de-cliente.md",
    PerfilIdealDeClienteFrontmatterSchema
  );
  const teseDeValor = getEntity<TeseDeValorFrontmatter>(
    "direcao/tese-de-valor.md",
    TeseDeValorFrontmatterSchema
  );
  const oferta = getEntity<OfertaFrontmatter>("direcao/oferta.md", OfertaFrontmatterSchema);

  // --- Validação ---
  const primeirosClientes = getCollection<ClienteFrontmatter>(
    "validacao/primeiros-clientes",
    ClienteFrontmatterSchema
  );

  // --- Caixa ---
  const fluxoDeCaixa = getCollection<FluxoDeCaixaEntryFrontmatter>(
    "caixa/fluxo-de-caixa",
    FluxoDeCaixaEntryFrontmatterSchema
  );
  const erp = getCollection<ErpRecordFrontmatter>("caixa/erp", ErpRecordFrontmatterSchema);

  // Completion heuristic: single-record page counts complete if its file
  // exists (getEntity returns non-null); collection page counts complete if
  // it has at least 1 entry (getCollection returns a non-empty array).
  const sectionSummaries = [
    {
      sectionName: "Founder",
      completed: [objetivo, estiloDeVida].filter(Boolean).length,
      total: 2,
      href: "/founder/objetivo",
    },
    {
      sectionName: "Direção",
      completed: [
        mapaDoMercado.length > 0,
        mapaDeProblemas.length > 0,
        Boolean(perfilIdealDeCliente),
        Boolean(teseDeValor),
        Boolean(oferta),
      ].filter(Boolean).length,
      total: 5,
      href: "/direcao/mapa-do-mercado",
    },
    {
      sectionName: "Validação",
      completed: [Boolean(oferta), primeirosClientes.length > 0].filter(Boolean).length,
      total: 2,
      href: "/validacao/oferta",
    },
    {
      sectionName: "Caixa",
      completed: [fluxoDeCaixa.length > 0, erp.length > 0].filter(Boolean).length,
      total: 2,
      href: "/caixa/fluxo-de-caixa",
    },
  ];

  const activity: ActivityEntry[] = [
    ...(objetivo
      ? [{ title: objetivo.frontmatter.title, updatedAt: objetivo.frontmatter.updatedAt, href: "/founder/objetivo" }]
      : []),
    ...(estiloDeVida
      ? [
          {
            title: estiloDeVida.frontmatter.title,
            updatedAt: estiloDeVida.frontmatter.updatedAt,
            href: "/founder/estilo-de-vida",
          },
        ]
      : []),
    ...mapaDoMercado.map((entry) => ({
      title: entry.frontmatter.title,
      updatedAt: entry.frontmatter.updatedAt,
      href: "/direcao/mapa-do-mercado",
    })),
    ...mapaDeProblemas.map((entry) => ({
      title: entry.frontmatter.title,
      updatedAt: entry.frontmatter.updatedAt,
      href: "/direcao/mapa-de-problemas",
    })),
    ...(perfilIdealDeCliente
      ? [
          {
            title: perfilIdealDeCliente.frontmatter.title,
            updatedAt: perfilIdealDeCliente.frontmatter.updatedAt,
            href: "/direcao/perfil-ideal-de-cliente",
          },
        ]
      : []),
    ...(teseDeValor
      ? [
          {
            title: teseDeValor.frontmatter.title,
            updatedAt: teseDeValor.frontmatter.updatedAt,
            href: "/direcao/tese-de-valor",
          },
        ]
      : []),
    ...(oferta
      ? [{ title: oferta.frontmatter.title, updatedAt: oferta.frontmatter.updatedAt, href: "/direcao/oferta" }]
      : []),
    ...primeirosClientes.map((entry) => ({
      title: entry.frontmatter.customer_name,
      updatedAt: entry.frontmatter.updatedAt,
      href: `/validacao/primeiros-clientes/${entry.slug}`,
    })),
    ...fluxoDeCaixa.map((entry) => ({
      title: entry.frontmatter.title,
      updatedAt: entry.frontmatter.updatedAt,
      href: "/caixa/fluxo-de-caixa",
    })),
    ...erp.map((entry) => ({
      title: entry.frontmatter.entry_name,
      updatedAt: entry.frontmatter.updatedAt,
      href: `/caixa/erp/${entry.slug}`,
    })),
  ]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 8)
    .map((entry) => ({ ...entry, updatedAt: formatDate(entry.updatedAt) }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Visão geral do estado do teu BusinessOS."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sectionSummaries.map((section) => (
          <SectionSummaryWidget key={section.sectionName} {...section} />
        ))}
      </div>
      <RecentActivityWidget items={activity} />
    </div>
  );
}
