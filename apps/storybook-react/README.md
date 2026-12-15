# @jagel/storybook-react

The stories of `@jagel/ui-react` (private, never published to npm). They're part of the docs site: see `apps/docs/README.md` for `pnpm docs:dev` and `pnpm docs:build`. On its own it runs on http://localhost:6007.

## Adding stories

Copy `src/Button.stories.tsx`:

- `Default` has args, so its controls work. Every other story shows fixed examples and has `parameters: fixed`.
- The comment above a story is its description on the docs page. Say when to use it, and agree with `ai/jagel-ui/references/react.md`.
- `argTypesOf` and `docsOf` fill the props table from the component source. Don't write props by hand.
