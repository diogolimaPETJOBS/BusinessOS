"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { TextareaField } from "@/components/content/fields/TextareaField";
import { BriefingPrompt } from "@/components/content/BriefingPrompt";
import { arrayToText, textToArray } from "@/lib/forms/array-text";

import { saveTeseDeValor } from "./actions";

interface TeseDeValorFormProps {
  initial: {
    belief_statement: string;
    why_now: string;
    unfair_advantage: string;
    key_assumptions: string[];
    risks: string[];
    evidence_for_belief: string;
    who_disagrees: string;
    what_would_change_your_mind: string;
    body: string;
  };
}

export function TeseDeValorForm({ initial }: TeseDeValorFormProps) {
  const [belief, setBelief] = React.useState(initial.belief_statement);
  const [whyNow, setWhyNow] = React.useState(initial.why_now);
  const [unfairAdvantage, setUnfairAdvantage] = React.useState(initial.unfair_advantage);
  const [keyAssumptions, setKeyAssumptions] = React.useState(
    arrayToText(initial.key_assumptions)
  );
  const [risks, setRisks] = React.useState(arrayToText(initial.risks));
  const [evidence, setEvidence] = React.useState(initial.evidence_for_belief);
  const [whoDisagrees, setWhoDisagrees] = React.useState(initial.who_disagrees);
  const [wouldChangeMind, setWouldChangeMind] = React.useState(
    initial.what_would_change_your_mind
  );
  const [body, setBody] = React.useState(initial.body);
  const [isPending, startTransition] = React.useTransition();

  function handleSave() {
    startTransition(async () => {
      try {
        await saveTeseDeValor({
          belief_statement: belief,
          why_now: whyNow,
          unfair_advantage: unfairAdvantage,
          key_assumptions: textToArray(keyAssumptions),
          risks: textToArray(risks),
          evidence_for_belief: evidence,
          who_disagrees: whoDisagrees,
          what_would_change_your_mind: wouldChangeMind,
          body,
        });
        toast.success("Tese de Valor guardada.");
      } catch {
        toast.error("Não foi possível guardar a Tese de Valor.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextareaField
          label="Que evidência concreta (não suposição) já tens de que isto é verdade?"
          value={evidence}
          onChange={setEvidence}
          placeholder="Conversas, dados, experimentos já feitos"
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Quem discordaria desta tese, e porquê?"
          value={whoDisagrees}
          onChange={setWhoDisagrees}
          rows={3}
        />
        <TextareaField
          label="Que resultado te faria abandonar esta tese?"
          value={wouldChangeMind}
          onChange={setWouldChangeMind}
          rows={3}
        />
        <TextareaField
          label="Declaração de crença"
          value={belief}
          onChange={setBelief}
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Porquê agora"
          value={whyNow}
          onChange={setWhyNow}
          rows={3}
        />
        <TextareaField
          label="Vantagem injusta"
          value={unfairAdvantage}
          onChange={setUnfairAdvantage}
          rows={3}
        />
        <TextareaField
          label="Suposições-chave (uma por linha)"
          value={keyAssumptions}
          onChange={setKeyAssumptions}
          rows={4}
        />
        <TextareaField
          label="Riscos (um por linha)"
          value={risks}
          onChange={setRisks}
          rows={4}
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
        sectionTitle="Tese de Valor"
        fields={[
          { label: "Evidência concreta da crença", value: evidence },
          { label: "Quem discordaria e porquê", value: whoDisagrees },
          { label: "O que te faria abandonar a tese", value: wouldChangeMind },
          { label: "Declaração de crença", value: belief },
          { label: "Porquê agora", value: whyNow },
          { label: "Vantagem injusta", value: unfairAdvantage },
          { label: "Suposições-chave", value: keyAssumptions },
          { label: "Riscos", value: risks },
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
