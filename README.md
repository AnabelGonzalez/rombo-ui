# Rombo UI

Beautiful Astro websites, built faster with AI. Accessible components, expressive themes, design presets, and a native MCP server. Plain CSS, no React, and no Tailwind.

## Run the demo

1. Install Node.js 22.23.4 or newer (required by Astro 7).
2. In this folder, run `npm install`. This downloads Astro.
3. Run `npm run dev` and open the address it prints. You see the demo page and it reloads as you edit. The docs are at `/docs/`.

## What is in it

- `src/styles/rombo.css`: the tokens (colours, type, spacing, corners, motion), the icon set and the basic parts. Load it once.
- `src/components/`: one `.astro` file per component.
- `src/lib/`: small helpers the components share (rolling digits, sliding active indicator, chart formatting and DOM updates, motion, and toasts).
- `src/pages/index.astro`: the demo page.
- `src/docs/`: the docs for each component. `meta.ts` holds the summary, props, slots, events and accessibility notes. Each other `.astro` file is one example, and its code is shown on the page as written.
- `src/pages/docs/`: the docs pages. `src/site/docs.ts` builds the navigation and the plain text copies at `/docs/<name>.md`.
- `public/fonts/`: 10 self-hosted `.woff2` font files (Onest, Newsreader, and IBM Plex Sans) plus `OFL.txt`, so nothing loads from Google Fonts.

## Registry and MCP server

- `npm run registry` writes `registry/`: one JSON file per component with its docs and every file it needs, plus `base.json` for the stylesheet and setup. It runs on its own before each build and deploy, so never edit `registry/` by hand.
- `mcp/` is the MCP server, a Cloudflare Worker that reads the registry. See `mcp/README.md` to run it and put it online.

## Writing docs

To add an example, create an `.astro` file in the component's folder in `src/docs/` and add it to the `examples` list in its `meta.ts`. Import components with the `rombo/` alias, such as `rombo/components/Button.astro`. The alias is set in `tsconfig.json`.

## Themes and presets

Set a theme, mode, and optional design preset on `<html>`:

```html
<html data-theme="peony" data-mode="dark" data-preset="editorial">
```

Themes: `dusk`, `peony`, `pistachio`, `apricot`, `lagoon`, and neutral `stone`. Presets: `soft` (default), `editorial`, and `technical`. To create a custom theme, set `--primary` and `--accent` to any two colours. Page, panel, surface, border, tint, and text tokens are mixed from them in light and dark mode (semantic status tokens `--success`, `--warning`, and `--danger` remain fixed).

## Deploy on Cloudflare

- **Docs and showcase site:** Connect the repo in Cloudflare Pages (build command: `npm run build`, output directory: `dist`), or run `npm run build && npx wrangler deploy` using the root `wrangler.jsonc`.
- **MCP server:** Run `npm run deploy` inside `mcp/`. Then set `repo` and `mcpUrl` in `src/site/docs.ts`.

## Blocks and components (53 total)

- **Blocks:** Hero, SectionHeader, MediaText, FeatureGrid, LogoCloud, ComparisonTable, FaqSection, TestimonialsSection, CtaBanner, ContactForm, Footer, Navbar, PricingTable.
- **Forms:** Input, Select, Checkbox, RadioGroup, Switch, Range, FileInput, DatePicker.
- **UI Primitives:** Button, ButtonGroup, Dropdown, ThemeSwitch, Card, Badge, Avatar, Tooltip, Kbd, Divider, Table, LineChartCard, BarChartCard, RollingNumber, ExpandCard, Carousel, Gallery, Timeline, VideoPlayer, Tabs, Accordion, Steps, Breadcrumbs, Pagination, Banner, Alert, EmptyState, Progress, Skeleton, Toaster, Dialog, Drawer.

All components respect `prefers-reduced-motion`.

## Licence

MIT (see [LICENSE](./LICENSE)). The bundled self-hosted webfonts in `public/fonts/` (Onest, Newsreader, and IBM Plex Sans) are licensed under the SIL Open Font License 1.1 (see [public/fonts/OFL.txt](./public/fonts/OFL.txt)).
