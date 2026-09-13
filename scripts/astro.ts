import { rm } from 'node:fs/promises';

const [command, mode] = Bun.argv.slice(2);
const allowed = command === 'dev' ? ['development', 'public', 'private'] : command === 'build' ? ['public', 'private'] : [];
if (!mode || !allowed.includes(mode)) {
  console.error('Usage: bun scripts/astro.ts dev <development|public|private> | build <public|private>');
  process.exit(1);
}
if (command === 'build') await rm('dist', { recursive: true, force: true });
const child = Bun.spawn([process.execPath, 'node_modules/astro/bin/astro.mjs', command], {
  stdin: 'inherit', stdout: 'inherit', stderr: 'inherit',
  env: { ...process.env, CONTENT_MODE: mode },
});
process.exit(await child.exited);
