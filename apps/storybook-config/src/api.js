import api from '../generated/api.json';

const LITERALS = /^'[^']*'( \| '[^']*')*$/;
const FIELD_TYPES = ['text', 'email', 'password', 'number', 'search', 'tel'];

/** @param {string} name @param {string} type */
function controlFor(name, type) {
  const literals = type.replace(/^number \| /, ''); // icon sizes: 'sm' | 'md' | 'lg', or a number of px
  if (LITERALS.test(literals)) {
    const options = literals.split(' | ').map((t) => t.slice(1, -1));
    return { control: { type: options.length > 5 ? 'select' : 'inline-radio' }, options };
  }
  if (type === 'HTMLInputTypeAttribute') return { control: { type: 'select' }, options: FIELD_TYPES };
  if (type === 'boolean' || type === 'number') return { control: { type } };
  if (type === 'string' || type === 'string | boolean') return { control: { type: 'text' } };
  if (type === 'ReactNode' && name !== 'children') return { control: { type: 'text' } };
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
 * @param {string} component the exported name: `Button`, `JglButton`, `JglThemeOptions`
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
        ...controlFor(p.name, p.type),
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
