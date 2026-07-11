import { PageHeader } from "@/components/layout/PageHeader";
import { getEntity } from "@/lib/content/read";
import { OfertaFrontmatterSchema, type OfertaFrontmatter } from "@/lib/schemas/oferta.schema";

import { OfertaDefinitionForm } from "./OfertaDefinitionForm";

export default function Page() {
  const entity = getEntity<OfertaFrontmatter>(
    "direcao/oferta.md",
    OfertaFrontmatterSchema
  );
  const fm = entity?.frontmatter;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Oferta"
        description="O que é vendido, para quem, a que preço e como é posicionado. Vê o estado de validação em Validação → Oferta."
      />
      <OfertaDefinitionForm
        initial={{
          offer_name: fm?.offer_name ?? "",
          promise: fm?.promise ?? "",
          deliverables: fm?.deliverables ?? [],
          price: fm?.price !== undefined ? String(fm.price) : "",
          pricing_model: fm?.pricing_model ?? "",
          positioning_statement: fm?.positioning_statement ?? "",
          status: fm?.status ?? "",
          alternative_considered: fm?.alternative_considered ?? "",
          biggest_objection_unsolved: fm?.biggest_objection_unsolved ?? "",
          kill_criteria: fm?.kill_criteria ?? "",
          body: entity?.body ?? "",
        }}
      />
    </div>
  );
}
