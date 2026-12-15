// The text of a GitHub Release: what each package's CHANGELOG.md says about one version, each change once.
// Usage: node tools/release/notes.mjs <version>
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const PACKAGES = ['css', 'react', 'angular', 'tokens'];

/** The lines of a changelog under `## <version>`. */
function section(changelog, version) {
  const lines = changelog.split('\n');
  const start = lines.indexOf(`## ${version}`);
  if (start === -1) return [];
  const end = lines.findIndex((line, i) => i > start && line.startsWith('## '));
  return lines.slice(start + 1, end === -1 ? undefined : end);
}

/** The changes in those lines. One can span several lines. */
function changes(lines) {
  const found = [];
  for (const line of lines) {
    if (line.startsWith('- ')) found.push(line);
    else if (line.startsWith('#')) found.push(null);
    else if (found.at(-1)) found[found.length - 1] += `\n${line}`;
  }
  return (
    found
      .filter(Boolean)
      .map((change) => change.trimEnd())
      // "Updated dependencies" and "- @jagel/ui-css@1.2.3": the packages always move together.
      .filter((change) => !/^- (Updated dependencies|@jagel\/ui-\w+@\S+$)/.test(change))
  );
}

/** @param {Record<string, string>} changelogs package name → CHANGELOG.md */
export function notes(changelogs, version) {
  const packagesOf = new Map();
  for (const [name, text] of Object.entries(changelogs)) {
    for (const change of changes(section(text, version))) {
      packagesOf.set(change, [...(packagesOf.get(change) ?? []), name]);
    }
  }
  const list = [...packagesOf].map(([change, names]) => `${change}\n\n  ${names.map((n) => `\`${n}\``).join(', ')}`);
  return [
    ...(list.length ? list : ['No changes besides the version.']),
    `To teach a coding assistant how to use Jagel-UI, run \`npx jagel-ui-ai\` in your project or unzip \`jagel-ui-ai-v${version}.zip\`.`,
  ].join('\n\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const version = process.argv[2];
  if (!version) {
    console.error('usage: node tools/release/notes.mjs <version>');
    process.exit(2);
  }
  const changelogs = {};
  for (const name of PACKAGES) {
    const file = join(ROOT, 'packages', name, 'CHANGELOG.md');
    if (existsSync(file)) changelogs[`@jagel/ui-${name}`] = readFileSync(file, 'utf8');
  }
  console.log(notes(changelogs, version));
}
