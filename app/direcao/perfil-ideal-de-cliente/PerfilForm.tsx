"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/content/fields/TextField";
import { TextareaField } from "@/components/content/fields/TextareaField";
import { BriefingPrompt } from "@/components/content/BriefingPrompt";
import { arrayToText, textToArray } from "@/lib/forms/array-text";

import { savePerfilIdealDeCliente } from "./actions";

interface PerfilFormProps {
  initial: {
    demographics: string;
    pains: string[];
    desires: string[];
    where_to_find_them: string[];
    buying_triggers: string[];
    objections: string[];
    anti_persona: string;
    willingness_to_pay_evidence: string;
    best_customer_example: string;
    body: string;
  };
}

export function PerfilForm({ initial }: PerfilFormProps) {
  const [demographics, setDemographics] = React.useState(initial.demographics);
  const [pains, setPains] = React.useState(arrayToText(initial.pains));
  const [desires, setDesires] = React.useState(arrayToText(initial.desires));
  const [whereToFind, setWhereToFind] = React.useState(
    arrayToText(initial.where_to_find_them)
  );
  const [buyingTriggers, setBuyingTriggers] = React.useState(
    arrayToText(initial.buying_triggers)
  );
  const [objections, setObjections] = React.useState(arrayToText(initial.objections));
  const [antiPersona, setAntiPersona] = React.useState(initial.anti_persona);
  const [wtpEvidence, setWtpEvidence] = React.useState(initial.willingness_to_pay_evidence);
  const [bestExample, setBestExample] = React.useState(initial.best_customer_example);
  const [body, setBody] = React.useState(initial.body);
  const [isPending, startTransition] = React.useTransition();

  function handleSave() {
    startTransition(async () => {
      try {
        await savePerfilIdealDeCliente({
          demographics,
          pains: textToArray(pains),
          desires: textToArray(desires),
          where_to_find_them: textToArray(whereToFind),
          buying_triggers: textToArray(buyingTriggers),
          objections: textToArray(objections),
          anti_persona: antiPersona,
          willingness_to_pay_evidence: wtpEvidence,
          best_customer_example: bestExample,
          body,
        });
        toast.success("Perfil Ideal de Cliente guardado.");
      } catch {
        toast.error("Não foi possível guardar o Perfil Ideal de Cliente.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextareaField
          label="Quem claramente NÃO é o teu cliente ideal, e porquê?"
          value={antiPersona}
          onChange={setAntiPersona}
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Que evidência tens de que este perfil paga por isto (não só concorda que é um problema)?"
          value={wtpEvidence}
          onChange={setWtpEvidence}
          rows={3}
          className="sm:col-span-2"
        />
        <TextField
          label="Quem é o exemplo real mais próximo deste perfil?"
          value={bestExample}
          onChange={setBestExample}
          placeholder="Nome/situação de alguém que já conheces"
          className="sm:col-span-2"
        />
        <TextareaField
          label="Demografia"
          value={demographics}
          onChange={setDemographics}
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Dores (uma por linha)"
          value={pains}
          onChange={setPains}
          rows={4}
        />
        <TextareaField
          label="Desejos (um por linha)"
          value={desires}
          onChange={setDesires}
          rows={4}
        />
        <TextareaField
          label="Onde encontrar (um por linha)"
          value={whereToFind}
          onChange={setWhereToFind}
          rows={4}
        />
        <TextareaField
          label="Gatilhos de compra (um por linha)"
          value={buyingTriggers}
          onChange={setBuyingTriggers}
          rows={4}
        />
        <TextareaField
          label="Objeções (uma por linha)"
          value={objections}
          onChange={setObjections}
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
        sectionTitle="Perfil Ideal de Cliente"
        fields={[
          { label: "Anti-persona (quem NÃO é o ICP)", value: antiPersona },
          { label: "Evidência de disposição a pagar", value: wtpEvidence },
          { label: "Melhor exemplo real de cliente", value: bestExample },
          { label: "Demografia", value: demographics },
          { label: "Dores", value: pains },
          { label: "Desejos", value: desires },
          { label: "Onde encontrar", value: whereToFind },
          { label: "Gatilhos de compra", value: buyingTriggers },
          { label: "Objeções", value: objections },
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
