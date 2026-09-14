import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { describe, expect, it } from "vite-plus/test";

import { parseFrontmatterSlug, validateBlogSlugs } from "./blog-validation";

describe("parseFrontmatterSlug", () => {
  it("reads lowercase kebab-case slugs from YAML frontmatter", () => {
    expect(parseFrontmatterSlug("---\ntitle: Example\nslug: hello-world\n---\nBody")).toBe(
      "hello-world",
    );
  });

  it("supports comments and quoted YAML keys or values", () => {
    expect(parseFrontmatterSlug('---\n"slug": same-slug # public id\n---\nBody')).toBe("same-slug");
    expect(parseFrontmatterSlug("---\nslug: 'quoted-slug'\n---\nBody")).toBe("quoted-slug");
  });

  it("does not read slug-looking text outside frontmatter", () => {
    expect(parseFrontmatterSlug("---\ntitle: Example\n---\nslug: body-text\n")).toBeUndefined();
  });

  it("leaves malformed slugs for Astro's collection schema", () => {
    expect(parseFrontmatterSlug("---\nslug: Not Valid\n---\nBody")).toBeUndefined();
  });
});

describe("validateBlogSlugs", () => {
  it("rejects duplicate public slugs before Astro generates routes", async () => {
    const directory = await mkdtemp(join(tmpdir(), "blog-slugs-"));
    try {
      await writeFile(join(directory, "first.md"), "---\nslug: same-slug\n---\nFirst\n");
      await writeFile(
        join(directory, "second.md"),
        "---\nslug: same-slug # duplicate\n---\nSecond\n",
      );

      await expect(validateBlogSlugs(directory)).rejects.toThrow("Duplicate blog slug");
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
});
