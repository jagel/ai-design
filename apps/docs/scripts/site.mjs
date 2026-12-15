// The docs site: this Storybook with the React and Angular ones inside it.
// Usage: node apps/docs/scripts/site.mjs dev     (pnpm docs:dev)    three dev servers; open http://localhost:6006
//        node apps/docs/scripts/site.mjs build   (pnpm docs:build)  one static site in apps/docs/storybook-static
import { spawn } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const PARTS = { react: '@jagel/storybook-react', angular: '@jagel/storybook-angular' };
const DOCS = '@jagel/docs';
const mode = process.argv[2];

const start = (...args) => spawn('pnpm', args, { cwd: ROOT, stdio: 'inherit' });
const run = (...args) =>
  new Promise((resolve) => {
    start(...args).on('exit', (code) => (code === 0 ? resolve() : process.exit(code ?? 1)));
  });

if (mode !== 'dev' && mode !== 'build') {
  console.error('usage: site.mjs dev | build');
  process.exit(2);
}

// The Storybooks show the built packages, so build those first.
await run('--filter', './packages/*', 'build');
await run('--filter', '@jagel/storybook-config', 'api');

if (mode === 'dev') {
  const servers = [...Object.values(PARTS), DOCS].map((name) => start('--filter', name, 'storybook'));
  const stop = () => servers.forEach((s) => s.kill());
  for (const s of servers) s.on('exit', stop);
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, stop);
} else {
  // Vite doesn't check types, so a story with a wrong prop would build.
  await run('-r', '--filter', './apps/*', 'typecheck');
  for (const name of [...Object.values(PARTS), DOCS]) await run('--filter', name, 'storybook:build');
  const site = `${ROOT}apps/docs/storybook-static`;
  for (const part of Object.keys(PARTS)) {
    rmSync(`${site}/${part}`, { recursive: true, force: true });
    cpSync(`${ROOT}apps/storybook-${part}/storybook-static`, `${site}/${part}`, { recursive: true });
  }
  console.log(`\nDocs site: ${site}`);
}
