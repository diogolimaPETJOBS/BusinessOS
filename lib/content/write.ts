// lib/content/write.ts
import fs from "fs";
import path from "path";
import crypto from "crypto";
import matter from "gray-matter";
import { resolveContentPath, sanitizeSlugSegment } from "./paths";
import type { BaseFrontmatter, ContentEntity } from "./types";

/**
 * Write `data` to `absolutePath` atomically: write to a temp file in the same
 * directory, then rename it over the target. Avoids partial/corrupted writes
 * if the process is interrupted mid-save.
 */
function writeFileAtomic(absolutePath: string, data: string): void {
  const dir = path.dirname(absolutePath);
  fs.mkdirSync(dir, { recursive: true });

  const tempPath = path.join(
    dir,
    `.${path.basename(absolutePath)}.${crypto.randomUUID()}.tmp`
  );

  fs.writeFileSync(tempPath, data, "utf-8");
  fs.renameSync(tempPath, absolutePath);
}

/**
 * Save (create or overwrite) a single-record content file at `relativePath`.
 * Always re-stamps `updatedAt` to the current ISO timestamp before writing,
 * regardless of what was passed in `frontmatter`.
 */
export function saveEntity<T extends BaseFrontmatter>(
  relativePath: string,
  frontmatter: T,
  body: string
): void {
  const absolutePath = resolveContentPath(relativePath);

  const stamped: T = {
    ...frontmatter,
    updatedAt: new Date().toISOString(),
  };

  const serialized = matter.stringify(body, stamped);
  writeFileAtomic(absolutePath, serialized);
}

/**
 * Create a new collection-entry content file at
 * `content/{relativeDirPath}/{slug}.md`. The slug is sanitized (kebab-cased,
 * ASCII-only, no path separators) before being used to build the filename.
 * Both `createdAt` and `updatedAt` are stamped to the current ISO timestamp.
 */
export function createEntity<T extends BaseFrontmatter>(
  relativeDirPath: string,
  slug: string,
  frontmatter: T,
  body: string
): ContentEntity<T> {
  const safeSlug = sanitizeSlugSegment(slug);
  if (!safeSlug) {
    throw new Error(`createEntity: slug "${slug}" is empty after sanitization`);
  }

  const relativePath = `${relativeDirPath.replace(/\/+$/, "")}/${safeSlug}.md`;
  const absolutePath = resolveContentPath(relativePath);

  const now = new Date().toISOString();
  const stamped: T = {
    ...frontmatter,
    createdAt: frontmatter.createdAt ?? now,
    updatedAt: now,
  };

  const serialized = matter.stringify(body, stamped);
  writeFileAtomic(absolutePath, serialized);

  return {
    path: relativePath,
    slug: safeSlug,
    frontmatter: stamped,
    body,
  };
}
