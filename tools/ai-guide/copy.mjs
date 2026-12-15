// Build step of @jagel/ui-react, @jagel/ui-angular and @jagel/ui-css: copies the AI guide (ai/jagel-ui/) and the
// jagel-ui-ai command into the package's published output. Fails when the guide is out of date.
// Usage (from a package folder): node ../../tools/ai-guide/copy.mjs <dest> [--bin <package.json>]
//   <dest>                  e.g. dist/ai
//   --bin <package.json>    also add "bin": { "jagel-ui-ai": "<dest relative to it>/jagel-ui-ai.mjs" } to that
//                           package.json (for ng-packagr, which writes dist/package.json itself)
import { execFileSync } from 'node:child_process';
import { chmodSync, copyFileSync, cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));

const args = process.argv.slice(2);
const dest = resolve(args[0] ?? '');
const binAt = args.includes('--bin') ? resolve(args[args.indexOf('--bin') + 1]) : null;
if (!args[0] || args[0].startsWith('--')) {
  console.error('usage: node tools/ai-guide/copy.mjs <dest> [--bin <package.json>]');
  process.exit(2);
}

try {
  execFileSync('node', [join(ROOT, 'tools/ai-guide/generate.mjs'), '--check'], { stdio: 'inherit' });
} catch {
  process.exit(1); // generate.mjs already said which files are out of date
}

rmSync(dest, { recursive: true, force: true });
cpSync(join(ROOT, 'ai/jagel-ui'), dest, { recursive: true });
copyFileSync(join(ROOT, 'tools/ai-guide/cli.mjs'), join(dest, 'jagel-ui-ai.mjs'));
chmodSync(join(dest, 'jagel-ui-ai.mjs'), 0o755);

if (binAt) {
  const pkg = JSON.parse(readFileSync(binAt, 'utf8'));
  pkg.bin = { 'jagel-ui-ai': relative(dirname(binAt), join(dest, 'jagel-ui-ai.mjs')).split('\\').join('/') };
  writeFileSync(binAt, JSON.stringify(pkg, null, 2) + '\n');
}
console.log(
  `AI guide copied to ${relative(process.cwd(), dest)}/${binAt ? ` (bin added to ${relative(process.cwd(), binAt)})` : ''}`,
);
