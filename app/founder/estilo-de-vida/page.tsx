import { PageHeader } from "@/components/layout/PageHeader";
import { getEntity } from "@/lib/content/read";
import {
  EstiloDeVidaFrontmatterSchema,
  type EstiloDeVidaFrontmatter,
} from "@/lib/schemas/estiloDeVida.schema";

import { EstiloDeVidaForm } from "./EstiloDeVidaForm";

export default function Page() {
  const entity = getEntity<EstiloDeVidaFrontmatter>(
    "founder/estilo-de-vida.md",
    EstiloDeVidaFrontmatterSchema
  );
  const fm = entity?.frontmatter;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Estilo de vida"
        description="Restrições e aspirações de estilo de vida que devem moldar as decisões estratégicas."
      />
      <EstiloDeVidaForm
        initial={{
          desired_income_monthly: fm?.desired_income_monthly ?? "",
          desired_work_hours_per_week: fm?.desired_work_hours_per_week ?? "",
          location_preference: fm?.location_preference ?? "",
          non_negotiables: fm?.non_negotiables ?? [],
          energizers: fm?.energizers ?? [],
          drainers: fm?.drainers ?? [],
          dealbreaker_scenario: fm?.dealbreaker_scenario ?? "",
          support_system: fm?.support_system ?? "",
          financial_runway_personal: fm?.financial_runway_personal ?? "",
          body: entity?.body ?? "",
        }}
      />
    </div>
  );
}
