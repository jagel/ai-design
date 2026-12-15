# Changesets

Every PR that changes a published package (`@jagel/ui-*`) adds a changeset: run `pnpm changeset`, pick the bump type and write one line for the changelog.

The four packages are versioned **together** (the `fixed` group in `config.json`), so `@jagel/ui-react@1.4.0` always goes with `@jagel/ui-css@1.4.0`. Changes are compared against `development`. Releases are published from `master`: see [docs/releasing.md](../docs/releasing.md).
