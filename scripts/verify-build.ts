import { existsSync } from 'node:fs';
const routes = ['index.html', 'v1/index.html', 'v2/index.html', 'v3/index.html', 'v4/index.html', 'v5/index.html'];
for (const route of routes) if (!existsSync(`dist/${route}`)) throw new Error(`Missing ${route}`);
const files = await Array.fromAsync(new Bun.Glob('**/*').scan({ cwd: 'dist', onlyFiles: true }));
const html = await Promise.all(files.filter((file) => file.endsWith('.html')).map((file) => Bun.file(`dist/${file}`).text()));
const output = html.join('\n');
for (const forbidden of ['employee-wellbeing-platform', 'self-hosted-home-server', 'student-community-platform', 'reference/latest-resume.pdf', 'reference/linkedin-profile.pdf']) {
  if (output.includes(forbidden)) throw new Error(`Leaked forbidden content: ${forbidden}`);
}

async function pageStyles(page: string) {
  const hrefs = [...page.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map((match) => match[1]);
  return `${page}\n${await Promise.all(hrefs.map((href) => Bun.file(`dist${href}`).text())).then((styles) => styles.join('\n'))}`;
}

const root = await Bun.file('dist/index.html').text();
const rootStyles = await pageStyles(root);
for (const id of ['v1', 'v2', 'v3', 'v4', 'v5']) {
  if (rootStyles.includes(`.${id}`)) throw new Error(`Chooser contains ${id} adapter CSS`);
  const page = await Bun.file(`dist/${id}/index.html`).text();
  if (!page.includes('noindex, nofollow')) throw new Error(`${id} is indexable`);
  if (!page.includes('data-theme-choice="dark"')) throw new Error(`${id} lacks theme control`);
  const styles = await pageStyles(page);
  if (!styles.includes(`.${id}`)) throw new Error(`${id} adapter CSS is absent`);
  for (const other of ['v1', 'v2', 'v3', 'v4', 'v5'].filter((candidate) => candidate !== id)) {
    if (styles.includes(`.${other}`)) throw new Error(`${id} contains ${other} adapter CSS`);
  }
}
console.log(`Verified ${routes.length} routes, public-output exclusions, and per-route CSS isolation.`);
