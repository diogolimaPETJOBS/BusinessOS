// lib/content/paths.ts
import path from "path";

/** Absolute path to the top-level /content directory — the single source of truth for all BusinessOS data. */
export const CONTENT_ROOT = path.join(process.cwd(), "content");

/**
 * Convert an arbitrary label (including accented Portuguese text) into a
 * kebab-case, ASCII-only slug suitable for use as a filename or route segment.
 *
 * e.g. "Estilo de Vida" -> "estilo-de-vida", "Cliente Nº 1 (Ação)" -> "cliente-no-1-acao"
 */
export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // strip accents/diacritics (combining marks left after NFD normalization)
    .replace(/[^\w\s-]/g, "") // strip anything that isn't a word char, whitespace, or hyphen
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-") // collapse whitespace/underscores into a single hyphen
    .replace(/-+/g, "-") // collapse repeated hyphens
    .replace(/^-+|-+$/g, ""); // trim leading/trailing hyphens
}

/**
 * Resolve a relative path (e.g. "founder/objetivo.md" or "validacao/primeiros-clientes")
 * against CONTENT_ROOT, guaranteeing the result never escapes CONTENT_ROOT
 * (basic traversal-attack hygiene for any user- or agent-supplied path/slug).
 *
 * Throws if the resolved path would fall outside CONTENT_ROOT.
 */
export function resolveContentPath(relativePath: string): string {
  const resolved = path.resolve(CONTENT_ROOT, relativePath);
  const rootWithSep = CONTENT_ROOT.endsWith(path.sep)
    ? CONTENT_ROOT
    : CONTENT_ROOT + path.sep;

  if (resolved !== CONTENT_ROOT && !resolved.startsWith(rootWithSep)) {
    throw new Error(
      `Path traversal detected: "${relativePath}" resolves outside CONTENT_ROOT`
    );
  }

  return resolved;
}

/**
 * Sanitize a single filename/slug segment (not a multi-segment path) by
 * slugifying it and stripping any remaining path-separator characters.
 * Use this before building a filename from user- or agent-supplied input
 * (e.g. a new collection entry's slug).
 */
export function sanitizeSlugSegment(segment: string): string {
  const slug = slugify(segment);
  return slug.replace(/[\\/]/g, "");
}
