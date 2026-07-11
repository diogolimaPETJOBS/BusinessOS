import { PageHeader } from "@/components/layout/PageHeader";
import { getEntity } from "@/lib/content/read";
import { ObjetivoFrontmatterSchema, type ObjetivoFrontmatter } from "@/lib/schemas/objetivo.schema";

import { ObjetivoForm } from "./ObjetivoForm";

export default function Page() {
  const entity = getEntity<ObjetivoFrontmatter>(
    "founder/objetivo.md",
    ObjetivoFrontmatterSchema
  );
  const fm = entity?.frontmatter;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Objetivo"
        description="A missão, visão e métrica norte que definem o porquê deste negócio."
      />
      <ObjetivoForm
        initial={{
          mission: fm?.mission ?? "",
          vision: fm?.vision ?? "",
          north_star_metric: fm?.north_star_metric ?? "",
          values: fm?.values ?? [],
          time_horizon: fm?.time_horizon ?? "",
          problem_you_solve: fm?.problem_you_solve ?? "",
          why_you: fm?.why_you ?? "",
          success_looks_like: fm?.success_looks_like ?? "",
          body: entity?.body ?? "",
        }}
      />
    </div>
  );
}
