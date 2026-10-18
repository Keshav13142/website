import { rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
const child = Bun.spawn([process.execPath, "node_modules/astro/bin/astro.mjs", "build"], {
  stdin: "inherit",
  stdout: "inherit",
  stderr: "inherit",
});

process.exit(await child.exited);
