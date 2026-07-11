// lib/content/read.ts
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ZodType } from "zod";
import { CONTENT_ROOT, resolveContentPath } from "./paths";
import type { ContentEntity } from "./types";

/** Derive a route-friendly slug from a content filename (strips the .md extension). */
function slugFromFilename(filename: string): string {
  return filename.replace(/\.md$/i, "");
}

/** Turn an absolute file path back into a path relative to CONTENT_ROOT, using forward slashes. */
function toRelativePath(absolutePath: string): string {
  return path.relative(CONTENT_ROOT, absolutePath).split(path.sep).join("/");
}

function parseAndValidate<T>(
  absolutePath: string,
  relativePath: string,
  schema: ZodType<T>
): ContentEntity<T> {
  const raw = fs.readFileSync(absolutePath, "utf-8");
  const { data, content } = matter(raw);

  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `Invalid frontmatter in content file "${relativePath}": ${result.error.message}`
    );
  }

  return {
    path: relativePath,
    slug: slugFromFilename(path.basename(absolutePath)),
    frontmatter: result.data,
    body: content.trim(),
  };
}

/**
 * Read + validate a single-record content file.
 *
 * Contract: if the file does not exist, returns `null` (does NOT throw) so callers
 * can render an empty/"not yet created" state. Any other read/parse/validation
 * failure throws a descriptive error, since that indicates malformed content
 * rather than an expected "nothing here yet" state.
 */
export function getEntity<T>(
  relativePath: string,
  schema: ZodType<T>
): ContentEntity<T> | null {
  const absolutePath = resolveContentPath(relativePath);

  if (!fs.existsSync(absolutePath)) {
    return null;
  }

  return parseAndValidate(absolutePath, relativePath, schema);
}

/**
 * Read + validate every `.md` file directly inside a collection directory.
 *
 * Contract: if the directory does not exist or contains no `.md` files,
 * returns an empty array (does NOT throw).
 */
export function getCollection<T>(
  relativeDirPath: string,
  schema: ZodType<T>
): ContentEntity<T>[] {
  const absoluteDirPath = resolveContentPath(relativeDirPath);

  if (!fs.existsSync(absoluteDirPath) || !fs.statSync(absoluteDirPath).isDirectory()) {
    return [];
  }

  const filenames = fs
    .readdirSync(absoluteDirPath)
    .filter((name) => name.toLowerCase().endsWith(".md"))
    .sort();

  return filenames.map((filename) => {
    const absolutePath = path.join(absoluteDirPath, filename);
    const relativePath = toRelativePath(absolutePath);
    return parseAndValidate(absolutePath, relativePath, schema);
  });
}
