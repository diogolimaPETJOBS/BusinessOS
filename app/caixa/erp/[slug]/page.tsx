import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/PageHeader";
import { getEntity } from "@/lib/content/read";
import { ErpRecordFrontmatterSchema, type ErpRecordFrontmatter } from "@/lib/schemas/erpRecord.schema";

import { ErpRecordForm } from "./ErpRecordForm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const entity = getEntity<ErpRecordFrontmatter>(
    `caixa/erp/${slug}.md`,
    ErpRecordFrontmatterSchema
  );

  if (!entity) {
    notFound();
  }

  const fm = entity.frontmatter;

  return (
    <div className="space-y-6">
      <PageHeader title={fm.entry_name} description="Registo de ERP — ferramenta, vendor ou transação." />
      <ErpRecordForm
        slug={slug}
        initial={{
          entry_name: fm.entry_name,
          type: fm.type ?? "",
          amount: fm.amount ?? "",
          frequency: fm.frequency ?? "",
          category: fm.category ?? "",
          status: fm.status ?? "",
          notes: fm.notes ?? "",
          body: entity.body,
        }}
      />
    </div>
  );
}
