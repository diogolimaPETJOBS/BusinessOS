"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/content/fields/TextField";
import { TextareaField } from "@/components/content/fields/TextareaField";
import { BriefingPrompt } from "@/components/content/BriefingPrompt";
import { arrayToText, textToArray } from "@/lib/forms/array-text";

import { saveObjetivo } from "./actions";

interface ObjetivoFormProps {
  initial: {
    mission: string;
    vision: string;
    north_star_metric: string;
    values: string[];
    time_horizon: string;
    problem_you_solve: string;
    why_you: string;
    success_looks_like: string;
    body: string;
  };
}

export function ObjetivoForm({ initial }: ObjetivoFormProps) {
  const [mission, setMission] = React.useState(initial.mission);
  const [vision, setVision] = React.useState(initial.vision);
  const [northStar, setNorthStar] = React.useState(initial.north_star_metric);
  const [values, setValues] = React.useState(arrayToText(initial.values));
  const [timeHorizon, setTimeHorizon] = React.useState(initial.time_horizon);
  const [problemYouSolve, setProblemYouSolve] = React.useState(initial.problem_you_solve);
  const [whyYou, setWhyYou] = React.useState(initial.why_you);
  const [successLooksLike, setSuccessLooksLike] = React.useState(initial.success_looks_like);
  const [body, setBody] = React.useState(initial.body);
  const [isPending, startTransition] = React.useTransition();

  function handleSave() {
    startTransition(async () => {
      try {
        await saveObjetivo({
          mission,
          vision,
          north_star_metric: northStar,
          values: textToArray(values),
          time_horizon: timeHorizon,
          problem_you_solve: problemYouSolve,
          why_you: whyYou,
          success_looks_like: successLooksLike,
          body,
        });
        toast.success("Objetivo guardado.");
      } catch {
        toast.error("Não foi possível guardar o Objetivo.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextareaField
          label="Que problema concreto isto resolve, e para quem?"
          value={problemYouSolve}
          onChange={setProblemYouSolve}
          placeholder="Descreve a dor real, não a versão polida"
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Por que tu és a pessoa certa para resolver isto?"
          value={whyYou}
          onChange={setWhyYou}
          placeholder="Experiência, acesso, obsessão pelo problema..."
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Como sabes, na prática, que está a funcionar daqui a 12 meses?"
          value={successLooksLike}
          onChange={setSuccessLooksLike}
          placeholder="Um resultado concreto e verificável, não uma sensação"
          rows={3}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Missão"
          value={mission}
          onChange={setMission}
          placeholder="Por que este negócio existe, nas tuas palavras"
          rows={4}
          className="sm:col-span-2"
        />
        <TextareaField
          label="Visão"
          value={vision}
          onChange={setVision}
          placeholder="Imagem de sucesso a longo prazo"
          rows={4}
          className="sm:col-span-2"
        />
        <TextField
          label="Métrica norte"
          value={northStar}
          onChange={setNorthStar}
          placeholder="O único número que mais importa agora"
        />
        <TextField
          label="Horizonte temporal"
          value={timeHorizon}
          onChange={setTimeHorizon}
          placeholder="Ex.: 5 anos"
        />
        <TextareaField
          label="Valores (um por linha)"
          value={values}
          onChange={setValues}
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
        sectionTitle="Objetivo"
        fields={[
          { label: "Que problema concreto isto resolve, e para quem?", value: problemYouSolve },
          { label: "Por que tu és a pessoa certa para resolver isto?", value: whyYou },
          { label: "Como sabes que está a funcionar daqui a 12 meses?", value: successLooksLike },
          { label: "Missão", value: mission },
          { label: "Visão", value: vision },
          { label: "Métrica norte", value: northStar },
          { label: "Horizonte temporal", value: timeHorizon },
          { label: "Valores", value: values },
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
