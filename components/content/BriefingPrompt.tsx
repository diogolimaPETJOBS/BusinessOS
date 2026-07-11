"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface BriefingField {
  label: string;
  value: string;
}

interface BriefingPromptProps {
  sectionTitle: string;
  fields: BriefingField[];
}

/**
 * Compiles the current answers on a form into a ready-to-paste prompt asking
 * an AI (e.g. Claude) to synthesize them into a short briefing. There is no
 * API call here — the user copies the prompt into their own AI conversation.
 */
export function BriefingPrompt({ sectionTitle, fields }: BriefingPromptProps) {
  const [copied, setCopied] = React.useState(false);

  const prompt = React.useMemo(() => {
    const answered = fields.filter((f) => f.value.trim().length > 0);
    const missing = fields.filter((f) => f.value.trim().length === 0);

    const lines = [
      `Analisa as minhas respostas sobre "${sectionTitle}" (parte do planeamento do meu negócio) e escreve um briefing conciso com:`,
      `1. Um parágrafo de síntese.`,
      `2. Pontos vagos, contraditórios ou que precisam de mais evidência.`,
      `3. Uma versão mais afiada e específica de cada resposta fraca.`,
      ``,
      `## Respostas`,
      ``,
      answered.length > 0
        ? answered.map((f) => `**${f.label}:** ${f.value.trim()}`).join("\n\n")
        : "(nenhuma resposta preenchida ainda)",
    ];

    if (missing.length > 0) {
      lines.push(
        ``,
        `## Ainda por responder`,
        ``,
        missing.map((f) => `- ${f.label}`).join("\n")
      );
    }

    return lines.join("\n");
  }, [fields, sectionTitle]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      toast.success("Prompt copiado — cola numa conversa com o Claude.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Não foi possível copiar. Seleciona o texto manualmente.");
    }
  }

  return (
    <div className="space-y-3 rounded-lg border border-dashed border-input p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium">Briefing por IA</p>
          <p className="text-xs text-muted-foreground">
            Copia este prompt e cola numa conversa com o Claude para gerar um briefing a partir das tuas respostas.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
          {copied ? <Check className="mr-1.5 h-3.5 w-3.5" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
          {copied ? "Copiado" : "Copiar prompt"}
        </Button>
      </div>
      <Textarea value={prompt} readOnly rows={6} className="font-mono text-xs" />
    </div>
  );
}
