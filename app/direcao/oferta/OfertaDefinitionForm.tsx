"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/content/fields/TextField";
import { TextareaField } from "@/components/content/fields/TextareaField";
import { SelectField } from "@/components/content/fields/SelectField";
import { BriefingPrompt } from "@/components/content/BriefingPrompt";
import { arrayToText, textToArray } from "@/lib/forms/array-text";

import { saveOfertaDefinition } from "./actions";

const STATUS_OPTIONS = [
  { value: "draft", label: "Rascunho" },
  { value: "active", label: "Ativa" },
  { value: "retired", label: "Retirada" },
];

interface OfertaDefinitionFormProps {
  initial: {
    offer_name: string;
    promise: string;
    deliverables: string[];
    price: string;
    pricing_model: string;
    positioning_statement: string;
    status: "draft" | "active" | "retired" | "";
    alternative_considered: string;
    biggest_objection_unsolved: string;
    kill_criteria: string;
    body: string;
  };
}

export function OfertaDefinitionForm({ initial }: OfertaDefinitionFormProps) {
  const [offerName, setOfferName] = React.useState(initial.offer_name);
  const [promise, setPromise] = React.useState(initial.promise);
  const [deliverables, setDeliverables] = React.useState(arrayToText(initial.deliverables));
  const [price, setPrice] = React.useState(initial.price);
  const [pricingModel, setPricingModel] = React.useState(initial.pricing_model);
  const [positioning, setPositioning] = React.useState(initial.positioning_statement);
  const [status, setStatus] = React.useState(initial.status);
  const [altConsidered, setAltConsidered] = React.useState(initial.alternative_considered);
  const [biggestObjection, setBiggestObjection] = React.useState(
    initial.biggest_objection_unsolved
  );
  const [killCriteria, setKillCriteria] = React.useState(initial.kill_criteria);
  const [body, setBody] = React.useState(initial.body);
  const [isPending, startTransition] = React.useTransition();

  function handleSave() {
    startTransition(async () => {
      try {
        await saveOfertaDefinition({
          offer_name: offerName,
          promise,
          deliverables: textToArray(deliverables),
          price,
          pricing_model: pricingModel,
          positioning_statement: positioning,
          status: (status as "draft" | "active" | "retired" | ""),
          alternative_considered: altConsidered,
          biggest_objection_unsolved: biggestObjection,
          kill_criteria: killCriteria,
          body,
        });
        toast.success("Oferta guardada.");
      } catch {
        toast.error("Não foi possível guardar a Oferta.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextareaField
          label="Que outro modelo de preço/oferta consideraste e descartaste, e porquê?"
          value={altConsidered}
          onChange={setAltConsidered}
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Qual é a maior objeção que ainda não sabes responder bem?"
          value={biggestObjection}
          onChange={setBiggestObjection}
          rows={3}
        />
        <TextareaField
          label="Que resultado faria abandonar esta oferta?"
          value={killCriteria}
          onChange={setKillCriteria}
          rows={3}
        />
        <TextField
          label="Nome da oferta"
          value={offerName}
          onChange={setOfferName}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Promessa"
          value={promise}
          onChange={setPromise}
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Entregáveis (um por linha)"
          value={deliverables}
          onChange={setDeliverables}
          rows={4}
          className="sm:col-span-2"
        />
        <TextField label="Preço" value={price} onChange={setPrice} placeholder="Ex.: R$49/mês" />
        <TextField
          label="Modelo de preço"
          value={pricingModel}
          onChange={setPricingModel}
          placeholder="Ex.: subscription, one-time"
        />
        <TextareaField
          label="Declaração de posicionamento"
          value={positioning}
          onChange={setPositioning}
          rows={3}
          className="sm:col-span-2"
        />
        <SelectField
          label="Estado"
          value={status}
          onChange={(v) => setStatus(v as typeof status)}
          options={STATUS_OPTIONS}
          placeholder="Selecionar estado"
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
        sectionTitle="Oferta"
        fields={[
          { label: "Alternativa considerada e descartada", value: altConsidered },
          { label: "Maior objeção ainda sem resposta", value: biggestObjection },
          { label: "Critério para abandonar a oferta", value: killCriteria },
          { label: "Nome da oferta", value: offerName },
          { label: "Promessa", value: promise },
          { label: "Entregáveis", value: deliverables },
          { label: "Preço", value: price },
          { label: "Modelo de preço", value: pricingModel },
          { label: "Posicionamento", value: positioning },
          { label: "Estado", value: status },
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
