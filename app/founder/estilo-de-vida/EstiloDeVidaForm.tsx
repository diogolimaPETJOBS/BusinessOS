"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/content/fields/TextField";
import { TextareaField } from "@/components/content/fields/TextareaField";
import { NumberField } from "@/components/content/fields/NumberField";
import { BriefingPrompt } from "@/components/content/BriefingPrompt";
import { arrayToText, textToArray } from "@/lib/forms/array-text";

import { saveEstiloDeVida } from "./actions";

interface EstiloDeVidaFormProps {
  initial: {
    desired_income_monthly: number | "";
    desired_work_hours_per_week: number | "";
    location_preference: string;
    non_negotiables: string[];
    energizers: string[];
    drainers: string[];
    dealbreaker_scenario: string;
    support_system: string;
    financial_runway_personal: string;
    body: string;
  };
}

export function EstiloDeVidaForm({ initial }: EstiloDeVidaFormProps) {
  const [income, setIncome] = React.useState<number | "">(initial.desired_income_monthly);
  const [hours, setHours] = React.useState<number | "">(
    initial.desired_work_hours_per_week
  );
  const [location, setLocation] = React.useState(initial.location_preference);
  const [nonNegotiables, setNonNegotiables] = React.useState(
    arrayToText(initial.non_negotiables)
  );
  const [energizers, setEnergizers] = React.useState(arrayToText(initial.energizers));
  const [drainers, setDrainers] = React.useState(arrayToText(initial.drainers));
  const [dealbreaker, setDealbreaker] = React.useState(initial.dealbreaker_scenario);
  const [supportSystem, setSupportSystem] = React.useState(initial.support_system);
  const [runway, setRunway] = React.useState(initial.financial_runway_personal);
  const [body, setBody] = React.useState(initial.body);
  const [isPending, startTransition] = React.useTransition();

  function handleSave() {
    startTransition(async () => {
      try {
        await saveEstiloDeVida({
          desired_income_monthly: income,
          desired_work_hours_per_week: hours,
          location_preference: location,
          non_negotiables: textToArray(nonNegotiables),
          energizers: textToArray(energizers),
          drainers: textToArray(drainers),
          dealbreaker_scenario: dealbreaker,
          support_system: supportSystem,
          financial_runway_personal: runway,
          body,
        });
        toast.success("Estilo de vida guardado.");
      } catch {
        toast.error("Não foi possível guardar o Estilo de vida.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextareaField
          label="Que cenário te faria fechar o negócio, mesmo sendo lucrativo?"
          value={dealbreaker}
          onChange={setDealbreaker}
          placeholder="O limite que não estás disposto a cruzar"
          rows={3}
          className="sm:col-span-2"
        />
        <TextField
          label="Quem te apoia (sócio, família, mentor) e como?"
          value={supportSystem}
          onChange={setSupportSystem}
          placeholder="Ex.: parceiro(a) cobre despesas fixas por 6 meses"
          className="sm:col-span-2"
        />
        <TextField
          label="Quanto tempo aguentas sem retirar pró-labore, se precisares?"
          value={runway}
          onChange={setRunway}
          placeholder="Ex.: 8 meses de poupança pessoal"
          className="sm:col-span-2"
        />
        <NumberField
          label="Rendimento mensal desejado"
          value={income}
          onChange={setIncome}
          min={0}
        />
        <NumberField
          label="Horas de trabalho/semana desejadas"
          value={hours}
          onChange={setHours}
          min={0}
        />
        <TextField
          label="Preferência de localização"
          value={location}
          onChange={setLocation}
          placeholder="Ex.: remoto, cidade fixa, viagens"
          className="sm:col-span-2"
        />
        <TextareaField
          label="Inegociáveis (um por linha)"
          value={nonNegotiables}
          onChange={setNonNegotiables}
          rows={4}
        />
        <TextareaField
          label="O que energiza (um por linha)"
          value={energizers}
          onChange={setEnergizers}
          rows={4}
        />
        <TextareaField
          label="O que drena (um por linha)"
          value={drainers}
          onChange={setDrainers}
          rows={4}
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
      <BriefingPrompt
        sectionTitle="Estilo de Vida"
        fields={[
          { label: "Cenário que faria fechar o negócio", value: dealbreaker },
          { label: "Sistema de apoio", value: supportSystem },
          { label: "Runway financeiro pessoal", value: runway },
          { label: "Rendimento mensal desejado", value: String(income) },
          { label: "Horas de trabalho/semana desejadas", value: String(hours) },
          { label: "Preferência de localização", value: location },
          { label: "Inegociáveis", value: nonNegotiables },
          { label: "O que energiza", value: energizers },
          { label: "O que drena", value: drainers },
          { label: "Notas", value: body },
        ]}
      />
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isPending}>
          {isPending ? "A guardar..." : "Guardar"}
        </Button>
      </div>
    </div>
  );
}
