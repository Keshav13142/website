import { rm } from "node:fs/promises";

import { validateBlogSlugs } from "./blog-validation";

await rm("dist", { recursive: true, force: true });
await validateBlogSlugs("src/content/blog");
const child = Bun.spawn([process.execPath, "node_modules/astro/bin/astro.mjs", "build"], {
  stdin: "inherit",
  stdout: "inherit",
  stderr: "inherit",
});

process.exit(await child.exited);
