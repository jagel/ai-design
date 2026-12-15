// Reads the public API of the packages for the AI guide (tools/ai-guide/README.md):
//   reactApi()    components, their props and hooks, from packages/react/src (TypeScript compiler API)
//   angularApi()  components, inputs and services, from packages/angular/src (same)
//   tokensApi()   every CSS variable and its value per theme, from packages/tokens (Style Dictionary build)
//   phosphorNames()  every Phosphor icon name (kebab-case), from @phosphor-icons/core
//   version()     the packages' version (they're versioned together)
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const pkg = (p) => join(ROOT, 'packages', p);

export function version() {
  return JSON.parse(readFileSync(join(pkg('react'), 'package.json'), 'utf8')).version;
}

/** A TypeScript program over one package, with its own tsconfig. */
function program(entry, tsconfig, extraFiles = [], host) {
  const cfg = ts.getParsedCommandLineOfConfigFile(
    tsconfig,
    {},
    { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} },
  );
  const options = { ...cfg.options, noEmit: true };
  return ts.createProgram([entry, ...extraFiles], options, host ?? ts.createCompilerHost(options));
}

// The raw /** */ text of a declaration. Not the checker's documentation: that treats `@jagel/ui-css` as a tag.
function jsDoc(checker, symbol) {
  let node = symbol.valueDeclaration ?? symbol.declarations?.[0];
  if (!node) return '';
  if (ts.isVariableDeclaration(node)) node = node.parent.parent;
  const text = node.getSourceFile().text;
  const ranges = ts.getLeadingCommentRanges(text, node.getFullStart()) ?? [];
  const doc = ranges.reverse().find((r) => text.startsWith('/**', r.pos));
  if (!doc) return '';
  return text
    .slice(doc.pos + 3, doc.end - 2)
    .split('\n')
    .map((l) => l.replace(/^\s*\* ?/, '').trim())
    .join(' ')
    .replace(/\s+/g, ' ')
    .replace(/\s*Written by [^.]*\(#\d+\), reviewed by Claude\./g, '') // provenance, not for users
    .trim();
}
// "Default `md`." as a whole sentence: moved to the Default column. Other mentions stay in the text.
const DEFAULT_RE = /\s*Default `([^`]+)`\.(?=\s|$)/;
const ANY_DEFAULT_RE = /Default `([^`]+)`/;
const isLiteral = (v) => (v != null && !/^[A-Za-z_$][\w$]*$/.test(v)) || /^(true|false|null|undefined)$/.test(v ?? '');
const docDefault = (v) => (v && !/^(true|false|null|-?\d+(\.\d+)?)$/.test(v) && !/^'.*'$/.test(v) ? `'${v}'` : v);

/** "'sm' | 'md' | 'lg'" for literal unions (aliases expanded), else the type as written. */
function typeText(checker, type, node) {
  const t = checker.getNonNullableType(type);
  const parts = t.isUnion() ? t.types : [t];
  const literal = (p) => p.isLiteral() || p.flags & ts.TypeFlags.BooleanLiteral;
  if (parts.every(literal) || (t.isUnion() && parts.every((p) => literal(p) || p.flags & ts.TypeFlags.Number))) {
    const names = parts.map((p) => checker.typeToString(p).replace(/"/g, "'"));
    if (names.includes('true') && names.includes('false')) {
      names.splice(names.indexOf('true'), 1);
      names.splice(names.indexOf('false'), 1, 'boolean');
    }
    return names.join(' | ');
  }
  const written = node?.getText();
  if (written && !/HTMLAttributes|\[/.test(written)) return written.replace(/\s+/g, ' ');
  return checker.typeToString(t);
}

/** Destructuring defaults in a component's parameters: { size: "'md'", type: "'button'" }. */
function bindingDefaults(sourceFile) {
  const out = {};
  const visit = (n) => {
    if (ts.isBindingElement(n) && n.initializer && ts.isObjectBindingPattern(n.parent)) {
      out[(n.propertyName ?? n.name).getText()] = n.initializer.getText();
    }
    ts.forEachChild(n, visit);
  };
  visit(sourceFile);
  return out;
}

function propsOf(checker, iface, defaults) {
  const props = [];
  for (const m of iface.members) {
    if (!ts.isPropertySignature(m)) continue;
    const name = m.name.getText();
    const sym = checker.getSymbolAtLocation(m.name);
    let doc = jsDoc(checker, sym);
    const fromDoc = ANY_DEFAULT_RE.exec(doc)?.[1];
    doc = doc.replace(DEFAULT_RE, '').trim();
    const code = isLiteral(defaults[name]) ? defaults[name] : null;
    props.push({
      name,
      // `| undefined` is for apps with exactOptionalPropertyTypes; an optional prop already says it.
      type: typeText(checker, checker.getTypeAtLocation(m), m.type).replace(/ \| undefined$/, ''),
      required: !m.questionToken,
      default: code ?? docDefault(fromDoc) ?? null,
      description: doc,
    });
  }
  return props;
}

/** The native element a props interface extends, e.g. `<button>` for ButtonHTMLAttributes. */
function nativeBase(iface) {
  const text = iface.heritageClauses?.map((h) => h.getText()).join(' ') ?? '';
  const m = /(\w+)HTMLAttributes<HTML(\w+)Element>/.exec(text);
  if (!m) return null;
  const el = { Button: 'button', Input: 'input', Anchor: 'a', Div: 'div' }[m[2]] ?? m[2].toLowerCase();
  const omitted = [...text.matchAll(/'([^']+)'/g)].map((x) => x[1]);
  return { element: el, omitted };
}

export function reactApi() {
  const root = pkg('react');
  const entry = join(root, 'src/index.ts');
  const prog = program(entry, join(root, 'tsconfig.json'));
  const checker = prog.getTypeChecker();
  const index = prog.getSourceFile(entry);
  const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(index));
  const byName = Object.fromEntries(exports.map((s) => [s.name, s]));
  const real = (s) => (s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s);
  const components = [];
  const hooks = [];
  for (const s of exports) {
    const sym = real(s);
    const decl = sym.declarations?.[0];
    if (!decl) continue;
    const isValue = sym.flags & (ts.SymbolFlags.Function | ts.SymbolFlags.Variable);
    if (!isValue || !/^[A-Z]/.test(s.name) || !byName[`${s.name}Props`]) {
      if (isValue && /^use[A-Z]/.test(s.name)) {
        const fn = decl;
        const ret = fn.type?.getText();
        const retSym = ret && byName[ret] && real(byName[ret]);
        const iface = retSym?.declarations?.[0];
        hooks.push({
          name: s.name,
          description: jsDoc(checker, sym),
          returns: ret,
          members: iface && ts.isInterfaceDeclaration(iface) ? propsOf(checker, iface, {}) : [],
        });
      }
      continue;
    }
    const iface = real(byName[`${s.name}Props`]).declarations[0];
    components.push({
      name: s.name,
      description: jsDoc(checker, sym),
      propsType: `${s.name}Props`,
      native: nativeBase(iface),
      props: propsOf(checker, iface, bindingDefaults(decl.getSourceFile())),
    });
  }
  const types = ['Size', 'Role', 'ButtonVariant', 'IconButtonVariant', 'Theme']
    .filter((n) => byName[n])
    .map((n) => ({ name: n, type: typeText(checker, checker.getDeclaredTypeOfSymbol(real(byName[n]))) }));
  return { package: '@jagel/ui-react', exports: exports.map((s) => s.name), components, hooks, types };
}

/** `button[jgl-button], a[jgl-button]` → [{ element: 'button', attribute: 'jgl-button' }, …]. */
function parseSelector(selector) {
  return selector.split(',').map((part) => {
    const m = /^\s*([\w-]*)(?:\[([\w-]+)\])?\s*$/.exec(part);
    return { element: m[1] || null, attribute: m[2] ?? null };
  });
}

function decoratorArgs(node, name) {
  for (const d of ts.getDecorators(node) ?? []) {
    const call = d.expression;
    if (ts.isCallExpression(call) && call.expression.getText() === name) return call.arguments[0];
  }
  return null;
}

const objProp = (obj, key) =>
  obj?.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText() === key)?.initializer;

function angularMembers(checker, cls) {
  const inputs = [];
  const methods = [];
  const properties = [];
  for (const m of cls.members) {
    const mods = ts.getModifiers(m)?.map((x) => x.getText()) ?? [];
    if (mods.includes('private') || mods.includes('protected') || !m.name || m.name.getText().startsWith('#')) continue;
    const name = m.name.getText();
    const sym = checker.getSymbolAtLocation(m.name);
    let doc = sym ? jsDoc(checker, sym) : '';
    const fromDoc = ANY_DEFAULT_RE.exec(doc)?.[1];
    doc = doc.replace(DEFAULT_RE, '').trim();
    const init = ts.isPropertyDeclaration(m) ? m.initializer : null;
    const callee = init && ts.isCallExpression(init) ? init.expression.getText() : null;
    if (callee && ['input', 'input.required', 'model', 'model.required'].includes(callee)) {
      const typeArg = init.typeArguments?.[0];
      const first = init.arguments[0];
      const type = typeArg
        ? typeText(checker, checker.getTypeFromTypeNode(typeArg), typeArg)
        : first
          ? typeText(checker, checker.getBaseTypeOfLiteralType(checker.getTypeAtLocation(first)))
          : 'unknown';
      const def = first && !callee.endsWith('.required') && first.getText() !== 'undefined' ? first.getText() : null;
      inputs.push({
        name,
        type: type.replace(/ \| undefined$/, ''),
        required: callee.endsWith('.required'),
        twoWay: callee.startsWith('model'),
        default: def ?? docDefault(fromDoc) ?? null,
        description: doc,
      });
    } else if (ts.isMethodDeclaration(m)) {
      if (
        cls.heritageClauses?.some((h) => /ControlValueAccessor/.test(h.getText())) &&
        /^(writeValue|register|setDisabledState)/.test(name)
      )
        continue;
      const sig = `${name}(${m.parameters.map((p) => p.getText()).join(', ')})${m.type ? ': ' + m.type.getText() : ''}`;
      methods.push({ name, signature: sig, description: doc });
    } else if (ts.isPropertyDeclaration(m) && !callee?.startsWith('inject')) {
      properties.push({ name, type: checker.typeToString(checker.getTypeAtLocation(m)), description: doc });
    }
  }
  return { inputs, methods, properties };
}

export function angularApi() {
  const root = pkg('angular');
  const entry = join(root, 'src/public-api.ts');
  const prog = program(entry, join(root, 'tsconfig.lib.json'));
  const checker = prog.getTypeChecker();
  const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(prog.getSourceFile(entry)));
  const real = (s) => (s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s);
  const components = [];
  const services = [];
  const interfaces = [];
  const functions = [];
  for (const s of exports) {
    const sym = real(s);
    const decl = sym.declarations?.[0];
    if (!decl) continue;
    if (ts.isClassDeclaration(decl)) {
      const meta = decoratorArgs(decl, 'Component') ?? decoratorArgs(decl, 'Directive');
      const members = angularMembers(checker, decl);
      if (meta) {
        const selector = objProp(meta, 'selector').getText().slice(1, -1);
        const cva = !!objProp(meta, 'providers')?.getText().includes('NG_VALUE_ACCESSOR');
        components.push({
          name: s.name,
          selector,
          selectors: parseSelector(selector),
          description: jsDoc(checker, sym),
          formControl: cva,
          ...members,
        });
      } else if (decoratorArgs(decl, 'Injectable')) {
        services.push({ name: s.name, description: jsDoc(checker, sym), ...members });
      }
    } else if (ts.isInterfaceDeclaration(decl)) {
      interfaces.push({ name: s.name, description: jsDoc(checker, sym), props: propsOf(checker, decl, {}) });
    } else if (ts.isFunctionDeclaration(decl)) {
      const sig = `${s.name}(${decl.parameters.map((p) => p.getText()).join(', ')})${decl.type ? ': ' + decl.type.getText() : ''}`;
      functions.push({ name: s.name, signature: sig, description: jsDoc(checker, sym) });
    }
  }
  const types = ['JglSize', 'JglRole', 'JglButtonVariant', 'JglIconButtonVariant', 'Theme']
    .map((n) => exports.find((s) => s.name === n))
    .filter(Boolean)
    .map((s) => ({ name: s.name, type: typeText(checker, checker.getDeclaredTypeOfSymbol(real(s))) }));
  return {
    package: '@jagel/ui-angular',
    exports: exports.map((s) => s.name),
    components,
    services,
    interfaces,
    functions,
    types,
  };
}

export async function tokensApi() {
  const { buildTokens, DEFAULT_THEME } = await import(join(pkg('tokens'), 'scripts/build.mjs'));
  const out = await buildTokens();
  const mod = await import('data:text/javascript,' + encodeURIComponent(out['tokens.js']));
  return { themes: mod.themes, defaultTheme: DEFAULT_THEME, values: mod.values };
}

export function phosphorNames() {
  const require = createRequire(join(ROOT, 'package.json'));
  const dir = join(dirname(require.resolve('@phosphor-icons/core')), '..', 'assets', 'regular');
  return new Set(
    readdirSync(dir)
      .filter((f) => f.endsWith('.svg'))
      .map((f) => f.slice(0, -4)),
  );
}

export const pascal = (name) => name.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
