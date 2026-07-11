import { PageHeader } from "@/components/layout/PageHeader";
import { getEntity } from "@/lib/content/read";
import {
  PerfilIdealDeClienteFrontmatterSchema,
  type PerfilIdealDeClienteFrontmatter,
} from "@/lib/schemas/perfilIdealDeCliente.schema";

import { PerfilForm } from "./PerfilForm";

export default function Page() {
  const entity = getEntity<PerfilIdealDeClienteFrontmatter>(
    "direcao/perfil-ideal-de-cliente.md",
    PerfilIdealDeClienteFrontmatterSchema
  );
  const fm = entity?.frontmatter;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Perfil Ideal de Cliente"
        description="Quem o negócio serve, em detalhe suficiente para orientar oferta e marketing."
      />
      <PerfilForm
        initial={{
          demographics: fm?.demographics ?? "",
          pains: fm?.pains ?? [],
          desires: fm?.desires ?? [],
          where_to_find_them: fm?.where_to_find_them ?? [],
          buying_triggers: fm?.buying_triggers ?? [],
          objections: fm?.objections ?? [],
          anti_persona: fm?.anti_persona ?? "",
          willingness_to_pay_evidence: fm?.willingness_to_pay_evidence ?? "",
          best_customer_example: fm?.best_customer_example ?? "",
          body: entity?.body ?? "",
        }}
      />
    </div>
  );
}
