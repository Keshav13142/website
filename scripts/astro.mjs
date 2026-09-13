import { spawn } from 'node:child_process';

const [command, mode = 'public'] = process.argv.slice(2);
const modesByCommand = {
  dev: ['public', 'private', 'development'],
  build: ['public', 'private'],
};
if (!(command in modesByCommand) || !modesByCommand[command].includes(mode)) {
  console.error('Usage: node scripts/astro.mjs dev <public|private|development> | build <public|private>');
  process.exit(1);
}

const executable = process.platform === 'win32' ? 'astro.cmd' : 'astro';
const child = spawn(executable, [command], {
  stdio: 'inherit',
  env: { ...process.env, CONTENT_MODE: mode },
  shell: false,
});
child.on('exit', (code) => process.exit(code ?? 1));
