# @jagel/docs

The Jagel-UI docs site (private, never published to npm). It's a Storybook with the docs pages, and it shows the React and Angular Storybooks in the same sidebar (Storybook composition).

```sh
pnpm docs:dev     # http://localhost:6006, with the React (6007) and Angular (6008) Storybooks
pnpm docs:build   # one static site in apps/docs/storybook-static
```

Both build the packages first, because the stories show the built packages. In dev mode, run `pnpm --filter <package> build` after changing a component.

The built site has this Storybook at the root and the others in `react/` and `angular/`, with relative links, so it works under any path. Serve it to look at it (`python3 -m http.server -d apps/docs/storybook-static`): it doesn't work from a `file://` URL.

## Adding a Foundations page

Copy `src/foundations/Color.mdx`. Values come from the tokens through the blocks in `src/blocks/`, never typed by hand:

- `<ColorTable group="neutral | primary | secondary | warning | error | focus" />`: each color variable, what it's for, and its value per theme.
- `<TokenTable prefix="space" sample="width" />`: every `--jgl-<prefix>-*` token with its value. `sample` draws it: `width`, `height`, `radius` or `shadow`.
- `<TypeTable />`: every text style with an example.

For code, use `<Source dark language="tsx" code={`…`} />` from `@storybook/addon-docs/blocks`: dark in both themes, like the code of the stories.

## Theme

The toolbar switcher sets `data-theme` on `<html>` in every story and page. Storybook doesn't send toolbar settings to composed Storybooks, so `@jagel/storybook-config` does: the docs site tells each embedded Storybook the theme with `postMessage`.
