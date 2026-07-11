"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/content/fields/TextField";
import { TextareaField } from "@/components/content/fields/TextareaField";
import { SelectField } from "@/components/content/fields/SelectField";
import { DateField } from "@/components/content/fields/DateField";
import { arrayToText, textToArray } from "@/lib/forms/array-text";

import { saveCliente } from "./actions";

const STATUS_OPTIONS = [
  { value: "prospect", label: "Prospect" },
  { value: "talked_to", label: "Conversámos" },
  { value: "trial", label: "Em trial" },
  { value: "paying", label: "Pagante" },
  { value: "churned", label: "Churned" },
];

interface ClienteFormProps {
  slug: string;
  initial: {
    customer_name: string;
    contact_info: string;
    status: "prospect" | "talked_to" | "trial" | "paying" | "churned" | "";
    key_quote: string;
    pains_confirmed: string[];
    next_step: string;
    last_contact_date: string;
    body: string;
  };
}

export function ClienteForm({ slug, initial }: ClienteFormProps) {
  const [customerName, setCustomerName] = React.useState(initial.customer_name);
  const [contactInfo, setContactInfo] = React.useState(initial.contact_info);
  const [status, setStatus] = React.useState(initial.status);
  const [keyQuote, setKeyQuote] = React.useState(initial.key_quote);
  const [painsConfirmed, setPainsConfirmed] = React.useState(
    arrayToText(initial.pains_confirmed)
  );
  const [nextStep, setNextStep] = React.useState(initial.next_step);
  const [lastContactDate, setLastContactDate] = React.useState(initial.last_contact_date);
  const [body, setBody] = React.useState(initial.body);
  const [isPending, startTransition] = React.useTransition();

  function handleSave() {
    startTransition(async () => {
      try {
        await saveCliente({
          slug,
          customer_name: customerName,
          contact_info: contactInfo,
          status: status as typeof status,
          key_quote: keyQuote,
          pains_confirmed: textToArray(painsConfirmed),
          next_step: nextStep,
          last_contact_date: lastContactDate,
          body,
        });
        toast.success("Cliente guardado.");
      } catch {
        toast.error("Não foi possível guardar o cliente.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Nome do cliente" value={customerName} onChange={setCustomerName} />
        <TextField label="Contacto" value={contactInfo} onChange={setContactInfo} />
        <SelectField
          label="Estado"
          value={status}
          onChange={(v) => setStatus(v as typeof status)}
          options={STATUS_OPTIONS}
          placeholder="Selecionar estado"
        />
        <DateField
          label="Último contacto"
          value={lastContactDate}
          onChange={setLastContactDate}
        />
        <TextareaField
          label="Citação marcante"
          value={keyQuote}
          onChange={setKeyQuote}
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Dores confirmadas (uma por linha)"
          value={painsConfirmed}
          onChange={setPainsConfirmed}
          rows={4}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Próximo passo"
          value={nextStep}
          onChange={setNextStep}
          rows={2}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Notas"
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
