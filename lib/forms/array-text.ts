// Small shared helpers for editing string-array frontmatter fields (e.g. `values`,
// `pains`, `deliverables`) as a single newline-separated Textarea, since the
// field/* components only bind to scalar values.

/** Render a string[] as newline-separated text for a Textarea. */
export function arrayToText(arr?: string[]): string {
  return (arr ?? []).join("\n");
}

/** Parse newline-separated Textarea text back into a trimmed, non-empty string[]. */
export function textToArray(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}
