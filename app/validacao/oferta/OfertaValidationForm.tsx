"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { TextareaField } from "@/components/content/fields/TextareaField";
import { SelectField } from "@/components/content/fields/SelectField";

import { saveOfertaValidation } from "./actions";

const VALIDATION_STATUS_OPTIONS = [
  { value: "untested", label: "Não testada" },
  { value: "testing", label: "Em teste" },
  { value: "validated", label: "Validada" },
  { value: "invalidated", label: "Invalidada" },
];

const CONFIDENCE_OPTIONS = [
  { value: "low", label: "Baixa" },
  { value: "medium", label: "Média" },
  { value: "high", label: "Alta" },
];

interface OfertaValidationFormProps {
  initial: {
    validation_status: "untested" | "testing" | "validated" | "invalidated" | "";
    confidence_level: "low" | "medium" | "high" | "";
    evidence_notes: string;
  };
}

export function OfertaValidationForm({ initial }: OfertaValidationFormProps) {
  const [validationStatus, setValidationStatus] = React.useState(
    initial.validation_status
  );
  const [confidenceLevel, setConfidenceLevel] = React.useState(initial.confidence_level);
  const [evidenceNotes, setEvidenceNotes] = React.useState(initial.evidence_notes);
  const [isPending, startTransition] = React.useTransition();

  function handleSave() {
    startTransition(async () => {
      try {
        await saveOfertaValidation({
          validation_status: validationStatus as typeof validationStatus,
          confidence_level: confidenceLevel as typeof confidenceLevel,
          evidence_notes: evidenceNotes,
        });
        toast.success("Validação da Oferta guardada.");
      } catch {
        toast.error("Não foi possível guardar a validação.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          label="Estado de validação"
          value={validationStatus}
          onChange={(v) => setValidationStatus(v as typeof validationStatus)}
          options={VALIDATION_STATUS_OPTIONS}
          placeholder="Selecionar estado"
        />
        <SelectField
          label="Nível de confiança"
          value={confidenceLevel}
          onChange={(v) => setConfidenceLevel(v as typeof confidenceLevel)}
          options={CONFIDENCE_OPTIONS}
          placeholder="Selecionar confiança"
        />
        <TextareaField
          label="Notas de evidência"
          value={evidenceNotes}
          onChange={setEvidenceNotes}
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
