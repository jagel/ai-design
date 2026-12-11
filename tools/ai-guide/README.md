# AI guide tools

The AI guide in `ai/jagel-ui/` tells any AI assistant how to build UI with Jagel-UI. Parts of it are generated from the code, and every example in it is checked, so it can't drift from the packages.

| File | Written by | Checked by |
|---|---|---|
| `SKILL.md` | Hand | `ai:check-examples` (code blocks) |
| `references/react.md` | Hand, except the `generated` blocks | `ai:generate --check`, `ai:check-examples` |
| `references/angular.md` | Hand, except the `generated` blocks | `ai:generate --check`, `ai:check-examples` |
| `references/patterns.md` | Hand | `ai:check-examples` |
| `references/tokens.md` | `ai:generate` (whole file) | `ai:generate --check` |
| `references/themes.md` | `ai:generate` (whole file) | `ai:generate --check` |

## Commands

```sh
pnpm ai:generate              # write the generated parts and the version headers
pnpm ai:generate --check      # exit 1 if anything is out of date (for CI); writes nothing
pnpm ai:check-examples        # check the examples in the hand-written files
pnpm ai:check-examples <file> # check another Markdown file
pnpm ai:test                  # tests for the checker (fixtures in test/fixtures/)
```

Run `pnpm ai:generate` after changing a component's props, its doc comments, or the tokens, and commit the result.

## How the generation works

`api.mjs` reads the public API with the TypeScript compiler API (no extra dependency):

- **React:** every component exported from `packages/react/src/index.ts` that has a `<Name>Props` interface; the props are that interface's own members (the native attributes it extends are summarised in one line). Hooks (`use*`) get a table of what they return.
- **Angular:** every `@Component` exported from `packages/angular/src/public-api.ts`, with its selector and its `input()` / `model()` members; services (`@Injectable`), their option interfaces and provider functions.
- **Types:** literal unions are expanded (`Size` → `'sm' | 'md' | 'lg'`).
- **Defaults:** from the code (`input('md')`, `{ size = 'md' }`), or from a "Default \`x\`" sentence in the doc comment. A doc sentence that is exactly "Default \`x\`." moves to the Default column.
- **Descriptions:** the doc comment as written. "Written by … reviewed by Claude." notes are left out.
- **Tokens:** `packages/tokens/scripts/build.mjs` builds the variables in memory; colors are described by role in `generate.mjs` (a new color token without a description fails the generation).

In react.md and angular.md, each block sits between `<!-- generated:start Name -->` and `<!-- generated:end Name -->`. A new component gets a new section at the end (move it if you like; the markers are what count). A block whose component no longer exists fails the generation, so its section has to be removed by hand.

## What the checker checks

`check-examples.mjs` reads the fenced code blocks of the hand-written files:

| Block | Checks |
|---|---|
| ` ```tsx ` | A complete module, type-checked against the React package's source, as an app compiles it (`strict`) |
| ` ```ts ` that imports Angular | Compiled with `ngc` and `strictTemplates` against the Angular package's source, so template expressions are type-checked too. Every Jgl component its template uses must be in its `imports` |
| ` ```html ` and Angular templates | Every `jgl-*` element or attribute is a real selector; every bound name is an input; required inputs are set; literal values are allowed values; `[(x)]` only on models |
| Every block | No raw colors (hex, `rgb()`, `oklch()`, `black`/`white`), no px values, no custom properties without `--jgl-`, no MDI, only `.jgl-*` classes that exist in `@jagel/ui-css`, only real themes, only real Phosphor icons |

Write ` ```tsx fragment ` (or `ts`, `html`) for a snippet that isn't a whole module: it gets every check except the type check. Prefer whole modules: an assistant copies them as they are.

`ngc` checks templates only once the TypeScript has no errors, so after fixing a TypeScript error, run the checker again: template errors may appear then.

`ngc` needs a few files on disk: the checker writes them to `packages/angular/.ai-examples/` (git-ignored) and deletes them afterwards.
