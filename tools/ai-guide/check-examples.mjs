// Checks the code blocks of the hand-written AI guide files (see tools/ai-guide/README.md):
//   ```tsx   a complete module, type-checked against @jagel/ui-react's source (strict)
//   ```ts    an Angular module, compiled with ngc (strictTemplates) against @jagel/ui-angular's source;
//            its `template:` also gets the html checks
//   ```html  Angular template: every jgl-* element and attribute is a real selector, every bound name a real input,
//            required inputs are set, and a ts block imports each Jgl* class its template uses
//   all      design rules: no raw colors, no px, only --jgl-* custom properties, no MDI, real .jgl-* classes,
//            real themes, Phosphor icons only
// Add `fragment` after the language (```tsx fragment) for a snippet that isn't a whole module: it gets the
// design-rule and template checks, but no type check.
// Usage: node tools/ai-guide/check-examples.mjs [files…]   (pnpm ai:check-examples; default: the guide's hand-written files)
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, relative, resolve } from 'node:path';
import ts from 'typescript';
import { ROOT, angularApi, pascal, phosphorNames, tokensApi } from './api.mjs';

const GUIDE = join(ROOT, 'ai/jagel-ui');
const DEFAULT_FILES = [
  'SKILL.md',
  'references/react.md',
  'references/angular.md',
  'references/patterns.md',
  'references/html.md',
].map((f) => join(GUIDE, f));
const files = process.argv.slice(2).length ? process.argv.slice(2).map((f) => resolve(f)) : DEFAULT_FILES;

const errors = [];
const fail = (block, line, msg) => errors.push(`${relative(ROOT, block.file)}:${block.line + line}: ${msg}`);

// ---------- Blocks ----------

function blocksOf(file) {
  const lines = readFileSync(file, 'utf8').split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const m = /^```(\w+)(.*)$/.exec(lines[i]);
    if (!m) continue;
    const start = i;
    while (++i < lines.length && !/^```\s*$/.test(lines[i]));
    out.push({
      file,
      lang: m[1],
      fragment: /\bfragment\b/.test(m[2]),
      line: start + 2,
      code: lines.slice(start + 1, i).join('\n'),
    });
  }
  return out;
}

const lineOf = (code, index) => code.slice(0, index).split('\n').length - 1;

// ---------- Design rules (every block) ----------

const cssClasses = new Set();
(function collectClasses(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) collectClasses(p);
    else if (e.name.endsWith('.css'))
      for (const m of readFileSync(p, 'utf8').matchAll(/\.(jgl-[\w-]+)/g)) cssClasses.add(m[1]);
  }
})(join(ROOT, 'packages/css/src'));
const phosphor = phosphorNames();
const phosphorPascal = new Set([...phosphor].map(pascal));
const { themes } = await tokensApi();

const RULES = [
  [
    /(?:[:'"`(,=]\s*)#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi,
    'raw hex color: use a --jgl-* color variable',
  ],
  [/\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/gi, 'raw color function: use a --jgl-* color variable'],
  [/(?<![\w-])\d*\.?\d+px\b/g, 'px value: use a --jgl-* space, radius or control variable'],
  [/var\(\s*--(?!jgl-)[\w-]+/g, 'custom property without the jgl- prefix: use the --jgl-* variables'],
  [/(?<![\w-])--(?!jgl-)[a-z][\w-]*\s*:/g, 'custom property without the jgl- prefix'],
  [/\bmdi[-:]/g, 'MDI icon: use Phosphor icons'],
  [/\b(?:black|white)\b(?=\s*[;,)'"}])/g, 'named black/white color: use a --jgl-* color variable'],
];

function checkRules(block) {
  const { code } = block;
  for (const [re, msg] of RULES)
    for (const m of code.matchAll(re)) fail(block, lineOf(code, m.index), `${msg} (${m[0].trim()})`);
  for (const m of code.matchAll(/\b(?:class|className)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{['"`]([^'"`]*)['"`]\})/g)) {
    for (const c of (m[1] ?? m[2] ?? m[3]).split(/\s+/)) {
      if (c.startsWith('jgl-') && !cssClasses.has(c))
        fail(block, lineOf(code, m.index), `class .${c} doesn't exist in @jagel/ui-css`);
    }
  }
  for (const m of code.matchAll(/data-theme\s*=\s*["']([^"']+)["']/g)) {
    if (!themes.includes(m[1]))
      fail(block, lineOf(code, m.index), `unknown theme "${m[1]}" (themes: ${themes.join(', ')})`);
  }
  for (const m of code.matchAll(/['"]@phosphor-icons\/(?!react['"]|core['"])[\w/-]+['"]/g)) {
    fail(
      block,
      lineOf(code, m.index),
      `import Phosphor icons from @phosphor-icons/react (React) or @jagel/ui-angular/icons (Angular)`,
    );
  }
  if (block.lang === 'tsx' || block.lang === 'jsx') {
    for (const m of code.matchAll(/<([A-Z]\w*Icon)\b/g)) {
      fail(
        block,
        lineOf(code, m.index),
        `<${m[1]} /> used directly: wrap it as <Icon icon={${m[1]}} /> for the Jagel defaults`,
      );
    }
  }
  for (const m of code.matchAll(/\bph([A-Z]\w*)\b/g)) {
    if (!phosphorPascal.has(m[1])) fail(block, lineOf(code, m.index), `ph${m[1]} isn't a Phosphor icon`);
  }
}

// ---------- Type checks ----------

// Examples are checked the way an app compiles them (`strict`, as in the Vite and Angular CLI templates),
// not with this repo's extra flags. CSS side-effect imports (`import '@jagel/ui-css'`) are allowed.
const APP_OPTIONS = {
  noUnusedLocals: true, // examples get copied: no leftover imports
  exactOptionalPropertyTypes: false,
  noUncheckedIndexedAccess: false,
  noUncheckedSideEffectImports: false,
};

/** Type-check virtual files inside a package directory, so its node_modules resolve. */
function typeCheck(blocks, { dir, tsconfig, paths, ext }) {
  if (!blocks.length) return;
  const virtual = new Map(blocks.map((b, i) => [join(dir, `__ai_example_${i}${ext}`), b]));
  const cfg = ts.getParsedCommandLineOfConfigFile(
    tsconfig,
    {},
    { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} },
  );
  const options = {
    ...cfg.options,
    ...APP_OPTIONS,
    noEmit: true,
    types: [],
    paths: { ...cfg.options.paths, ...paths },
  };
  const host = ts.createCompilerHost(options);
  const { fileExists, readFile, getSourceFile } = host;
  host.fileExists = (f) => virtual.has(f) || fileExists.call(host, f);
  host.readFile = (f) => (virtual.has(f) ? virtual.get(f).code : readFile.call(host, f));
  host.getSourceFile = (f, lang, ...rest) =>
    virtual.has(f)
      ? ts.createSourceFile(f, virtual.get(f).code, lang, true)
      : getSourceFile.call(host, f, lang, ...rest);
  const p = ts.createProgram([...virtual.keys()], options, host);
  for (const [f, block] of virtual) {
    const sf = p.getSourceFile(f);
    for (const d of [...p.getSyntacticDiagnostics(sf), ...p.getSemanticDiagnostics(sf)]) {
      const line = d.start != null ? sf.getLineAndCharacterOfPosition(d.start).line : 0;
      fail(block, line, `TS${d.code}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`);
    }
  }
}

/** Compile Angular blocks with ngc and strictTemplates, so template expressions are type-checked too. */
function ngCheck(blocks) {
  if (!blocks.length) return;
  const dir = join(angularPkg, '.ai-examples');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir);
  try {
    blocks.forEach((b, i) => writeFileSync(join(dir, `ex_${i}.ts`), b.code));
    writeFileSync(
      join(dir, 'tsconfig.json'),
      JSON.stringify({
        extends: '../tsconfig.json',
        compilerOptions: {
          ...APP_OPTIONS,
          noEmit: true,
          types: [],
          rootDir: '..',
          paths: {
            '@jagel/ui-angular': ['../src/public-api.ts'],
            '@jagel/ui-angular/icons': ['../icons/public-api.ts'],
          },
        },
        angularCompilerOptions: { strictTemplates: true },
        include: ['./*.ts'],
      }),
    );
    let output = '';
    try {
      execFileSync(join(angularPkg, 'node_modules/.bin/ngc'), ['-p', join(dir, 'tsconfig.json')], {
        cwd: angularPkg,
        encoding: 'utf8',
        stdio: 'pipe',
      });
    } catch (e) {
      // eslint-disable-next-line no-control-regex
      output = `${e.stdout ?? ''}${e.stderr ?? ''}`.replace(/\x1b\[[0-9;]*m/g, '');
      if (!output.trim()) throw e;
    }
    for (const m of output.matchAll(/ex_(\d+)\.ts:(\d+):\d+ - error (TS-?\d+|NG\d+): (.*)/g)) {
      fail(blocks[Number(m[1])], Number(m[2]) - 1, `${m[3]}: ${m[4]}`);
    }
    const unparsed = output.split('\n').filter((l) => / - error /.test(l) && !/ex_\d+\.ts:\d+/.test(l));
    for (const l of unparsed) errors.push(`ngc: ${l.trim()}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// ---------- Angular templates ----------

const angular = angularApi();
const GLOBAL_ATTRS = new Set(['class', 'style', 'id', 'title', 'role', 'tabindex', 'hidden', 'lang', 'dir', 'slot']);
const FORM_ATTRS = new Set(['formControlName', 'formControl', 'ngModel', 'ngModelOptions']);
const NATIVE_ATTRS = {
  button: ['type', 'disabled', 'form', 'name', 'value', 'autofocus', 'popovertarget'],
  a: ['href', 'target', 'rel', 'download', 'routerLink', 'routerLinkActive', 'queryParams'],
};

function matches(tag, attrs) {
  return angular.components.filter((c) =>
    c.selectors.some((s) => (!s.element || s.element === tag) && (!s.attribute || attrs.has(s.attribute))),
  );
}

function checkTemplate(block, template, offsetLine) {
  const used = new Set();
  const tagRe = /<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*\/?>/g;
  for (const t of template.matchAll(tagRe)) {
    const tag = t[1];
    const line = offsetLine + lineOf(template, t.index);
    const attrs = new Map();
    for (const a of t[2].matchAll(/([^\s=>/]+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s>]+))?/g))
      attrs.set(a[1], a[2]?.replace(/^["']|["']$/g, '') ?? '');
    const plain = new Set([...attrs.keys()]);
    const comps = matches(tag, plain);
    if (tag.startsWith('jgl-') && !comps.length) fail(block, line, `<${tag}> isn't a Jagel-UI component`);
    for (const name of plain) {
      if (name.startsWith('jgl-') && !angular.components.some((c) => c.selectors.some((s) => s.attribute === name))) {
        fail(block, line, `attribute ${name} isn't a Jagel-UI selector`);
      }
    }
    if (!comps.length) continue;
    comps.forEach((c) => used.add(c.name));
    const inputs = new Map(comps.flatMap((c) => c.inputs.map((i) => [i.name, i])));
    const selectorAttrs = new Set(comps.flatMap((c) => c.selectors.map((s) => s.attribute).filter(Boolean)));
    const set = new Set();
    for (const [raw, value] of attrs) {
      if (selectorAttrs.has(raw) || /^[#*@(]/.test(raw)) continue;
      const name = raw.replace(/^\[\(?|\)?\]$/g, '');
      if (/^(attr|class|style)\./.test(name) || /^(aria|data)-/.test(name) || GLOBAL_ATTRS.has(name)) continue;
      if (inputs.has(name)) {
        set.add(name);
        const input = inputs.get(name);
        if (raw.startsWith('[(') && !input.twoWay)
          fail(block, line, `[(${name})] on <${tag}>: ${name} isn't two-way (a model)`);
        if (!raw.startsWith('[') && value && /^'[^']*'( \| '[^']*')*$/.test(input.type)) {
          const allowed = input.type.split(' | ').map((v) => v.slice(1, -1));
          if (!allowed.includes(value)) fail(block, line, `${name}="${value}" on <${tag}>: allowed ${input.type}`);
        }
        continue;
      }
      if (FORM_ATTRS.has(name) && comps.some((c) => c.formControl)) continue;
      if ((NATIVE_ATTRS[tag] ?? []).includes(name)) continue;
      fail(block, line, `<${tag}> has no input "${name}" (inputs: ${[...inputs.keys()].join(', ')})`);
    }
    for (const [name, input] of inputs)
      if (input.required && !set.has(name)) fail(block, line, `<${tag}> needs ${name}`);
  }
  return used;
}

function checkAngularTs(block) {
  const sf = ts.createSourceFile('x.ts', block.code, ts.ScriptTarget.Latest, true);
  const visit = (n) => {
    if (
      ts.isPropertyAssignment(n) &&
      n.name.getText() === 'template' &&
      ts.isNoSubstitutionTemplateLiteral(n.initializer)
    ) {
      const tpl = n.initializer.text;
      const used = checkTemplate(block, tpl, lineOf(block.code, n.initializer.getStart() + 1));
      const obj = n.parent;
      const imports = obj.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText() === 'imports');
      const listed = new Set(imports ? [...imports.initializer.getText().matchAll(/\w+/g)].map((m) => m[0]) : []);
      for (const c of used) {
        if (!listed.has(c))
          fail(block, lineOf(block.code, obj.getStart()), `the component's imports must include ${c}`);
      }
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
}

// ---------- Run ----------

const all = files.flatMap((f) => {
  if (!existsSync(f)) {
    errors.push(`${relative(ROOT, f)}: missing`);
    return [];
  }
  return blocksOf(f);
});
const CHECKED = new Set(['tsx', 'ts', 'html', 'css', 'scss', 'jsx', 'js']);
const blocks = all.filter((b) => CHECKED.has(b.lang));
blocks.forEach(checkRules);

const isAngular = (b) => /@angular\/|@jagel\/ui-angular/.test(b.code);
for (const b of blocks.filter((b) => b.lang === 'html')) checkTemplate(b, b.code, 0);
for (const b of blocks.filter((b) => b.lang === 'ts' && isAngular(b))) checkAngularTs(b);

const angularPkg = join(ROOT, 'packages/angular');
if (!existsSync(join(angularPkg, 'icons/phosphor.ts'))) {
  execFileSync('node', ['scripts/icons.mjs'], { cwd: angularPkg, stdio: 'ignore' });
}
typeCheck(
  blocks.filter((b) => b.lang === 'tsx' && !b.fragment),
  {
    dir: join(ROOT, 'packages/react/src'),
    tsconfig: join(ROOT, 'packages/react/tsconfig.json'),
    paths: { '@jagel/ui-react': [join(ROOT, 'packages/react/src/index.ts')] },
    ext: '.tsx',
  },
);
ngCheck(blocks.filter((b) => b.lang === 'ts' && !b.fragment && isAngular(b)));

const counts = ['tsx', 'ts', 'html', 'css'].map((l) => `${blocks.filter((b) => b.lang === l).length} ${l}`).join(', ');
const fragments = blocks.filter((b) => b.fragment).length;
const unique = [...new Set(errors)];
if (unique.length) {
  console.error(unique.join('\n'));
  console.error(`\n${unique.length} problem(s) in the AI guide examples`);
  process.exit(1);
}
console.log(`AI guide examples OK (${counts}${fragments ? `; ${fragments} fragment(s) not type-checked` : ''})`);
