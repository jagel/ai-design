# Releasing

The four `@jagel/ui-*` packages always have the same version and are released together, by `.github/workflows/release.yml`. Nobody runs `npm publish` by hand, except once, before the first release.

## A release, step by step

1. **In each PR that changes a package:** add a changeset with `pnpm changeset` (which kind of version, and one line for the changelog).
2. **Merge up to `master`:** `feature/beta` → `development` → `master`.
3. **The workflow opens a "Version packages" PR** into `master`, with the new version, the changelogs and the AI guide's version. Review it and merge it.
4. **The workflow publishes:** the packages to npm, a GitHub Release `vX.Y.Z` with the changes and the AI guide zip, and the docs site to <https://jagel.github.io/ai-design/>.
5. **Merge `master` back** into `development` and `feature/beta`, so they get the new version and don't keep the used changesets.

Merge between these branches with "Create a merge commit", never a squash: squashing makes them look different and causes conflicts later.

npm needs a few minutes to show a new version after the workflow ends.

Every push to `master` runs all the checks first, and stops there if one fails. If a later step fails, use "Re-run failed jobs" on the run: versions already on npm are skipped.

GitHub doesn't start CI by itself on the "Version packages" PR, because a workflow opened it: an owner can approve the waiting run on the PR. It's optional. The checks run again after the merge and before anything is published, either way.

## Settings to turn on once

Only an owner can do these. They were done for 0.1.0 (2026-12-15), and are here for a new repo or a new package.

### GitHub (repo settings)

- [ ] **Actions → General → Workflow permissions:** check "Allow GitHub Actions to create and approve pull requests". Without it, step 3 fails.
- [ ] **Pages → Build and deployment → Source:** "GitHub Actions". GitHub then creates an environment called `github-pages` that only allows the default branch: under **Environments → github-pages**, add `master`, or the docs site can't be deployed.
- [ ] **Environments → New environment:** name it `npm`, and under "Deployment branches and tags" allow only `master`. This stops any other branch from publishing. To approve each publish yourself, also add yourself under "Required reviewers".
- [ ] **Branches (recommended):** for `development` and `master`, require the checks "Packages" and "Docs site" to pass before merging.

### npm

npm only accepts a trusted publisher for a package that already exists, and **forgets it if nothing is published through it within 2 days**. So do this part right before the first release, for example once the "Version packages" PR is open:

1. Create the `jagel` organization at <https://www.npmjs.com/org/create> (free for public packages), and turn on two-factor authentication for your account. This step can be done any time, and early is better: the package names depend on it.
2. Publish an empty `0.0.0` of each package, to create them:

   ```sh
   npm login
   for name in tokens css react angular; do
     dir=$(mktemp -d)
     echo "{\"name\":\"@jagel/ui-$name\",\"version\":\"0.0.0\",\"description\":\"Placeholder: the first release is 0.1.0\",\"license\":\"MIT\",\"repository\":\"github:jagel/ai-design\"}" > "$dir/package.json"
     npm publish "$dir" --access public
   done
   ```

   npm asks you to confirm in the browser, and takes about two minutes to show each package.

3. Let the workflow publish them (npm 11.15 or later):

   ```sh
   for name in tokens css react angular; do
     npm trust github "@jagel/ui-$name" --repo jagel/ai-design --file release.yml --env npm --allow-publish
   done
   ```

4. Release within 2 days. If it takes longer, remove the expired ones (`npm trust list` and `npm trust revoke`) and repeat step 3.
5. After the first release, in each package's settings on npmjs.com, choose "Require two-factor authentication and disallow tokens".

## Trying it without publishing

```sh
pnpm build
pnpm changeset pack --out-dir /tmp/jagel-ui   # the exact files npm would get
```

`pnpm version-packages` does what the "Version packages" PR does. It changes files, so run it in a copy of the repo.
