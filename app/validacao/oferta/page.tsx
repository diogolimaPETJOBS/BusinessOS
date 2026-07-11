import Link from "next/link";

import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/content/EmptyState";
import { getEntity } from "@/lib/content/read";
import { OfertaFrontmatterSchema, type OfertaFrontmatter } from "@/lib/schemas/oferta.schema";

import { OfertaValidationForm } from "./OfertaValidationForm";

function DefinitionField({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-sm text-foreground">{value && value.length > 0 ? value : "—"}</dd>
    </div>
  );
}

export default function Page() {
  const entity = getEntity<OfertaFrontmatter>(
    "direcao/oferta.md",
    OfertaFrontmatterSchema
  );
  const fm = entity?.frontmatter;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Validação da Oferta"
        description="Estado de validação da Oferta definida em Direção — experimentos, evidências e confiança atual."
      />

      <section className="space-y-3 rounded-lg border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-medium text-foreground">
            Definição da oferta (read-only)
          </h2>
          <Link
            href="/direcao/oferta"
            className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
          >
            Editar em Direção → Oferta
          </Link>
        </div>
        {fm ? (
          <dl className="grid gap-3 sm:grid-cols-2">
            <DefinitionField label="Nome da oferta" value={fm.offer_name} />
            <DefinitionField label="Preço" value={fm.price !== undefined ? String(fm.price) : undefined} />
            <DefinitionField label="Promessa" value={fm.promise} />
            <DefinitionField label="Estado" value={fm.status} />
          </dl>
        ) : (
          <p className="text-sm text-muted-foreground">
            A oferta ainda não foi definida em Direção → Oferta.
          </p>
        )}
      </section>

      <OfertaValidationForm
        initial={{
          validation_status: fm?.validation_status ?? "",
          confidence_level: fm?.confidence_level ?? "",
          evidence_notes: fm?.evidence_notes ?? "",
        }}
      />

      <section className="space-y-3">
        <h2 className="text-lg font-medium text-foreground">Experimentos</h2>
        {fm?.experiments && fm.experiments.length > 0 ? (
          <div className="flex flex-col gap-2">
            {fm.experiments.map((exp, idx) => (
              <div
                key={`${exp.name ?? "experimento"}-${idx}`}
                className="rounded-lg border border-border bg-card p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium text-foreground">
                    {exp.name ?? "Experimento sem nome"}
                  </h3>
                  {exp.date ? (
                    <span className="text-xs text-muted-foreground">{exp.date}</span>
                  ) : null}
                </div>
                <dl className="mt-2 space-y-1.5 text-sm">
                  {exp.hypothesis ? (
                    <div>
                      <dt className="text-xs text-muted-foreground">Hipótese</dt>
                      <dd className="text-foreground">{exp.hypothesis}</dd>
                    </div>
                  ) : null}
                  {exp.method ? (
                    <div>
                      <dt className="text-xs text-muted-foreground">Método</dt>
                      <dd className="text-foreground">{exp.method}</dd>
                    </div>
                  ) : null}
                  {exp.result ? (
                    <div>
                      <dt className="text-xs text-muted-foreground">Resultado</dt>
                      <dd className="text-foreground">{exp.result}</dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Sem experimentos registados"
            description="Os experimentos de validação aparecerão aqui assim que forem adicionados ao ficheiro da oferta."
          />
        )}
      </section>
    </div>
  );
}
