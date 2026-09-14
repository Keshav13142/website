import { readdir, readFile, rm } from "node:fs/promises";
import { join } from "node:path";

const blogDirectory = "src/content/blog";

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

const validateBlogSlugs = async () => {
  const seen = new Map<string, string>();
  for (const path of await markdownFiles(blogDirectory)) {
    const source = await readFile(path, "utf8");
    const slug = source.match(
      /^---\r?\n[\s\S]*?^slug:\s*['"]?([a-z0-9]+(?:-[a-z0-9]+)*)['"]?\s*$/m,
    )?.[1];
    if (!slug) continue; // Astro's collection schema reports missing or malformed frontmatter.
    const previous = seen.get(slug);
    if (previous) throw new Error(`Duplicate blog slug “${slug}” in ${previous} and ${path}.`);
    seen.set(slug, path);
  }
};

await rm("dist", { recursive: true, force: true });
await validateBlogSlugs();
const child = Bun.spawn([process.execPath, "node_modules/astro/bin/astro.mjs", "build"], {
  stdin: "inherit",
  stdout: "inherit",
  stderr: "inherit",
});

process.exit(await child.exited);
