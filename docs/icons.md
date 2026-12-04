# Icons

Jagel-UI uses [Phosphor](https://phosphoricons.com) icons. The guideline page in `design/` uses Material Design Icons (MDI); `tools/icons/mdi-phosphor.json` maps every MDI icon on the page to its Phosphor equivalent (checked by `pnpm icons:check`).

## Defaults

Both `<Icon>` (React, `@phosphor-icons/react`) and `<jgl-icon>` (Angular, `@phosphor-icons/core`) use the same defaults:

| Option | Default | Notes |
|---|---|---|
| `size` | `20` (px) | `sm` = 17, `md` = 20, `lg` = 23: the icon sizes of the IconButton sizes on the Jagel page. Inside a Button, icons are 17px |
| `weight` | `regular` | Matches the page's outline MDI icons. `fill` for selected states; `bold`, `light`, `thin` and `duotone` are available but not used by the design |
| `color` | `currentColor` | Icons take the text color of their parent |
| Accessibility | `aria-hidden="true"` | Icons are decorative. A button with only an icon needs `aria-label` (and `data-tooltip` on `.jgl-icon-btn`). Pass a `label` to make a standalone icon meaningful (`role="img"` and `aria-label`) |

## Mapping notes

- Phosphor has no Vue, React or Node.js logo. Those three map to the nearest shape (`triangle`, `atom`, `hexagon`); use the real brand logo as an image where the brand matters.
- qwen3-coder:30b drafted the mapping (#28); Claude reviewed it and changed 11 of 60 entries (4 names that don't exist in Phosphor, and 7 weaker matches).

## The guideline page

Converting `design/Jagel UI Guidelines.dc.html` from MDI to Phosphor is **deferred**: `design/` is never edited, and the page is not part of 0.1.0. The mapping is ready for when Storybook replaces the page or a converted copy is wanted.
