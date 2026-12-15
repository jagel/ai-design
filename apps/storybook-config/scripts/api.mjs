// Writes generated/api.json: the props of every component, extracted from the source by the AI guide's tools,
// so the props tables here and in ai/jagel-ui/ can't disagree. Run before every Storybook start or build.
import { mkdirSync, writeFileSync } from 'node:fs';
import { angularApi, reactApi } from '../../../tools/ai-guide/api.mjs';

const props = (list) =>
  list.map(({ name, type, default: value, description, required }) => ({
    name,
    type,
    default: value ?? null,
    description: description ?? '',
    required: Boolean(required),
  }));
const byName = (components, key) =>
  Object.fromEntries(components.map((c) => [c.name, { description: c.description, props: props(c[key]) }]));

const api = { react: byName(reactApi().components, 'props'), angular: byName(angularApi().components, 'inputs') };
const dir = new URL('../generated/', import.meta.url);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL('api.json', dir), JSON.stringify(api, null, 2) + '\n');
console.log(`api.json: ${Object.keys(api.react).length} React, ${Object.keys(api.angular).length} Angular components`);
