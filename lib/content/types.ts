// lib/content/types.ts

/** A single content file: parsed frontmatter + raw Markdown body. */
export interface ContentEntity<TFrontmatter> {
  /** Relative path from /content, e.g. "founder/objetivo.md" */
  path: string;
  /** Filename-derived slug, used as route param for collection items. */
  slug: string;
  /** Parsed + Zod-validated YAML frontmatter. */
  frontmatter: TFrontmatter;
  /** Raw Markdown body (freeform narrative/notes), excluding the frontmatter block. */
  body: string;
}

/** Base fields every frontmatter schema should include. */
export interface BaseFrontmatter {
  schemaVersion: number;
  title: string;
  updatedAt: string; // ISO 8601
  createdAt: string; // ISO 8601
}
