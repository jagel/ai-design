import api from '../generated/api.json';

const LITERALS = /^'[^']*'( \| '[^']*')*$/;

/** @param {string} type */
function controlFor(type) {
  if (LITERALS.test(type)) {
    return { control: { type: 'inline-radio' }, options: type.split(' | ').map((t) => t.slice(1, -1)) };
  }
  if (type === 'boolean') return { control: { type: 'boolean' } };
  if (type === 'string') return { control: { type: 'text' } };
  return { control: false };
}

/** @param {'react' | 'angular'} framework @param {string} component */
function entry(framework, component) {
  const found = /** @type {Record<string, any>} */ (api[framework])[component];
  if (!found)
    throw new Error(`${component} is not in the ${framework} API: run pnpm --filter @jagel/storybook-config api`);
  return found;
}

/**
 * The props table and controls of a component, from its source.
 * @param {'react' | 'angular'} framework
 * @param {string} component the exported name: `Button`, `JglButton`
 * @returns {Record<string, any>}
 */
export function argTypesOf(framework, component) {
  return Object.fromEntries(
    entry(framework, component).props.map((/** @type {any} */ p) => [
      p.name,
      {
        name: p.name,
        description: p.description,
        type: { required: p.required },
        table: { type: { summary: p.type }, ...(p.default ? { defaultValue: { summary: p.default } } : {}) },
        ...controlFor(p.type),
      },
    ]),
  );
}

/**
 * The component's description, from its source, as the docs page intro.
 * @param {'react' | 'angular'} framework
 * @param {string} component
 */
export function docsOf(framework, component) {
  return { docs: { description: { component: entry(framework, component).description } } };
}

/** Parameters for a story without args: its controls would do nothing, so hide them. */
export const fixed = { controls: { disable: true } };
