import { PageHeader } from "@/components/layout/PageHeader";
import { getEntity } from "@/lib/content/read";
import {
  TeseDeValorFrontmatterSchema,
  type TeseDeValorFrontmatter,
} from "@/lib/schemas/teseDeValor.schema";

import { TeseDeValorForm } from "./TeseDeValorForm";

export default function Page() {
  const entity = getEntity<TeseDeValorFrontmatter>(
    "direcao/tese-de-valor.md",
    TeseDeValorFrontmatterSchema
  );
  const fm = entity?.frontmatter;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tese de Valor"
        description="A aposta estratégica: por que este negócio vai criar e capturar valor."
      />
      <TeseDeValorForm
        initial={{
          belief_statement: fm?.belief_statement ?? "",
          why_now: fm?.why_now ?? "",
          unfair_advantage: fm?.unfair_advantage ?? "",
          key_assumptions: fm?.key_assumptions ?? [],
          risks: fm?.risks ?? [],
          evidence_for_belief: fm?.evidence_for_belief ?? "",
          who_disagrees: fm?.who_disagrees ?? "",
          what_would_change_your_mind: fm?.what_would_change_your_mind ?? "",
          body: entity?.body ?? "",
        }}
      />
    </div>
  );
}
