import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const markdownFiles = async (directory: string): Promise<string[]> => {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) return markdownFiles(path);
      return entry.isFile() && path.endsWith(".md") ? [path] : [];
    }),
  );
  return nested.flat();
};

const frontmatterBlock = (source: string): string | undefined => {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  return match?.[1];
};

export const parseFrontmatterSlug = (source: string): string | undefined => {
  const frontmatter = frontmatterBlock(source);
  if (!frontmatter) return undefined;

  const match = frontmatter.match(
    /^['"]?slug['"]?\s*:\s*(?:"([^"]*)"|'([^']*)'|([^#\r\n]*?))\s*(?:#.*)?$/m,
  );
  const slug = (match?.[1] ?? match?.[2] ?? match?.[3])?.trim();
  if (!slug || !slugPattern.test(slug)) return undefined;
  return slug;
};

export const validateBlogSlugs = async (blogDirectory: string): Promise<void> => {
  const seen = new Map<string, string>();
  for (const path of await markdownFiles(blogDirectory)) {
    const slug = parseFrontmatterSlug(await readFile(path, "utf8"));
    if (!slug) continue; // Astro's collection schema reports missing or malformed frontmatter.

    const previous = seen.get(slug);
    if (previous) throw new Error(`Duplicate blog slug “${slug}” in ${previous} and ${path}.`);
    seen.set(slug, path);
  }
};
