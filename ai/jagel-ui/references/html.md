<!-- Jagel-UI v0.2.0 -->

# Jagel-UI in plain HTML

Jagel-UI v0.2.0

Reports and mockups need no Node, no npm and no framework: one HTML file that loads the published CSS from a CDN. For an app, use the packages instead (`react.md`, `angular.md`).

## Reports

A report is one HTML file that loads `jagel-ui.css` and `report.css`. If the project or its guideline has a report template, start from it. Don't write your own styles.

- Keep the exact version in the addresses, so a finished report doesn't change later.
- Use `data-theme="jagel-light"` on `<html>` for a report that will be printed.
- Escape text that comes from outside (code, issues, command output): `&amp;`, `&lt;`, `&gt;`.

```html
<!doctype html>
<html lang="en" data-theme="jagel-light">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Report title</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jagel/ui-css@0.2.0/dist/fonts.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jagel/ui-css@0.2.0/dist/jagel-ui.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jagel/ui-css@0.2.0/dist/report.css" />
  </head>
  <body>
    <main class="jgl-report">
      <h1>Report title</h1>
    </main>
  </body>
</html>
```

Inside `<main class="jgl-report">`, headings, paragraphs, lists, tables, quotes and code need no classes. These parts have one:

```html
<dl class="jgl-report-meta">
  <div><dt>Branch</dt><dd>main</dd></div>
</dl>

<dl class="jgl-report-stats">
  <div><dt>Critical</dt><dd>1</dd></div>
  <div><dt>High</dt><dd>3</dd></div>
</dl>

<progress class="jgl-report-progress" value="3" max="8" aria-label="Stories done">3 of 8</progress>

<span class="jgl-report-tag" data-color="error">Critical</span>
<span class="jgl-report-tag" data-color="neutral">Low</span>
```

A tag takes `data-color`: `neutral` (the default), `primary`, `secondary`, `info`, `warning` or `error`. Always write the status in words: color is never the only sign. Put a wide table in `<div class="jgl-report-table">`.

## Mockups

A mockup is a static page with the `.jgl-*` classes. Keep the exact version in the address, so it doesn't change later:

```html
<!doctype html>
<html lang="en" data-theme="jagel-dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Mockup: sign in</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jagel/ui-css@0.2.0/dist/fonts.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jagel/ui-css@0.2.0/dist/jagel-ui.css" />
  </head>
  <body>
    <main class="jgl-stack" data-gap="6">
      <h1 class="jgl-h3">Sign in</h1>
      <div class="jgl-textline">
        <input class="jgl-textline-input" id="email" type="email" placeholder=" " />
        <label class="jgl-textline-label" for="email">Email</label>
      </div>
      <div class="jgl-cluster" data-gap="3">
        <button class="jgl-btn" type="button" data-variant="ghost">Cancel</button>
        <button class="jgl-btn" type="button" data-variant="solid">Sign in</button>
      </div>
    </main>
  </body>
</html>
```

- **Button:** `.jgl-btn` with `data-size` (`sm`, `md`, `lg`), `data-color` (`primary`, `secondary`, `warning`, `error`) and `data-variant` (`outline`, `solid`, `soft`, `ghost`).
- **IconButton:** `.jgl-icon-btn`, with the same `aria-label` and `data-tooltip`, and an `<svg>` from Phosphor inside.
- **TextLine:** as above. `placeholder=" "` and the label after the input are required. For an error, add `data-has-errors="true"` to the wrapper.
- **Text and layout:** the type classes, `.jgl-stack` and `.jgl-cluster` (see `SKILL.md`).
- Dropdown, Table, Navbar, Tag and Card don't exist yet. Build a simple version in a `<style>` block with the `--jgl-*` variables from `tokens.md`, and say in the mockup that it isn't a component yet.
