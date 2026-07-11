"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/content/fields/TextField";
import { TextareaField } from "@/components/content/fields/TextareaField";
import { NumberField } from "@/components/content/fields/NumberField";
import { SelectField } from "@/components/content/fields/SelectField";

import { saveErpRecord } from "./actions";

const TYPE_OPTIONS = [
  { value: "subscription", label: "Assinatura" },
  { value: "one_time_expense", label: "Despesa pontual" },
  { value: "revenue_source", label: "Fonte de receita" },
  { value: "tool", label: "Ferramenta" },
];

const STATUS_OPTIONS = [
  { value: "active", label: "Ativo" },
  { value: "cancelled", label: "Cancelado" },
  { value: "pending", label: "Pendente" },
];

interface ErpRecordFormProps {
  slug: string;
  initial: {
    entry_name: string;
    type: "subscription" | "one_time_expense" | "revenue_source" | "tool" | "";
    amount: number | "";
    frequency: string;
    category: string;
    status: "active" | "cancelled" | "pending" | "";
    notes: string;
    body: string;
  };
}

export function ErpRecordForm({ slug, initial }: ErpRecordFormProps) {
  const [entryName, setEntryName] = React.useState(initial.entry_name);
  const [type, setType] = React.useState(initial.type);
  const [amount, setAmount] = React.useState<number | "">(initial.amount);
  const [frequency, setFrequency] = React.useState(initial.frequency);
  const [category, setCategory] = React.useState(initial.category);
  const [status, setStatus] = React.useState(initial.status);
  const [notes, setNotes] = React.useState(initial.notes);
  const [body, setBody] = React.useState(initial.body);
  const [isPending, startTransition] = React.useTransition();

  function handleSave() {
    startTransition(async () => {
      try {
        await saveErpRecord({
          slug,
          entry_name: entryName,
          type: type as typeof type,
          amount,
          frequency,
          category,
          status: status as typeof status,
          notes,
          body,
        });
        toast.success("Registo de ERP guardado.");
      } catch {
        toast.error("Não foi possível guardar o registo.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Nome" value={entryName} onChange={setEntryName} />
        <SelectField
          label="Tipo"
          value={type}
          onChange={(v) => setType(v as typeof type)}
          options={TYPE_OPTIONS}
          placeholder="Selecionar tipo"
        />
        <NumberField label="Valor" value={amount} onChange={setAmount} min={0} step={0.01} />
        <TextField
          label="Frequência"
          value={frequency}
          onChange={setFrequency}
          placeholder="Ex.: monthly, one-time, annual"
        />
        <TextField label="Categoria" value={category} onChange={setCategory} />
        <SelectField
          label="Estado"
          value={status}
          onChange={(v) => setStatus(v as typeof status)}
          options={STATUS_OPTIONS}
          placeholder="Selecionar estado"
        />
        <TextareaField
          label="Notas"
          value={notes}
          onChange={setNotes}
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Contexto adicional"
          value={body}
          onChange={setBody}
          rows={4}
          className="sm:col-span-2"
        />
      </div>
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isPending}>
          {isPending ? "A guardar..." : "Guardar"}
        </Button>
      </div>
    </div>
  );
}
