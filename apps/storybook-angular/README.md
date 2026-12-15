# @jagel/storybook-angular

The stories of `@jagel/ui-angular` (private, never published to npm). They're part of the docs site: see `apps/docs/README.md` for `pnpm docs:dev` and `pnpm docs:build`. On its own it runs on http://localhost:6008.

## Adding stories

Copy `src/button.stories.ts`:

- `Default` has args, so its controls work. Every other story shows fixed examples and has `parameters: fixed`.
- The comment above a story is its description on the docs page. Say when to use it, and agree with `ai/jagel-ui/references/angular.md`.
- `argTypesOf` and `docsOf` fill the props table from the component source. Don't write props by hand.
- A template only sees what's in `props`, icons included (`props: { phTrash }`), and it isn't type-checked: a missing icon or a missing required input builds fine and only shows in the browser. Look at every new story.
