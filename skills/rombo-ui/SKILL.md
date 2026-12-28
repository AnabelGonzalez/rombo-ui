---
name: rombo-ui
description: >-
  Build accessible, modern Astro websites with Rombo UI (plain CSS, zero React, zero Tailwind).
  Use whenever creating or editing Astro pages, blocks, forms, themes, design presets, or layout
  classes with Rombo UI, or when working with the Rombo UI MCP server and CLI.
---

# Rombo UI

Rombo UI is a plain-CSS component and block library for Astro (50+ components including `Icon`). Every component is a standalone `.astro` file using CSS custom properties and zero external UI frameworks.

## 1. Preferred workflow (MCP server or CLI)

When the **Rombo UI MCP server** is connected:

1. Call `search_components` with a page or UI goal (such as `"SaaS landing page"`, `"settings page"`, `"workshop booking"`, or `""` to list all 50+ components).
2. Call `get_guide` (`"setup"`, `"layout"`, `"themes"`, or `"icons"`) before writing custom CSS.
3. Call `get_components` with `include_setup: true` on the first install to retrieve deduplicated `.astro` files, `src/rombo/styles/rombo.css`, `public/fonts/OFL.txt`, and font URLs in one batch. Pass `include_example_deps: true` if you also want companion components used in documented examples.
4. Call `get_component_docs` when you need exact props, slots, events, or accessibility notes for a specific component.

Without MCP, use the CLI or copy files from the repo:

```bash
npx rombo-ui init
npx rombo-ui list
npx rombo-ui add navbar hero media-text pricing-table faq-section footer
```

Machine-readable docs are also available at `/llms.txt`, `/llms-full.txt`, and `/docs/<slug>.md`.

## 2. Project setup

1. Add the path alias in `tsconfig.json`:
   ```json
   {
     "compilerOptions": {
       "baseUrl": ".",
       "paths": { "rombo/*": ["src/rombo/*"] }
     }
   }
   ```
2. Import the stylesheet once in your base Astro layout:
   ```astro
   import 'rombo/styles/rombo.css';
   ```
3. Configure `<html>` and `<body>`:
   ```html
   <html lang="en" data-theme="dusk" data-mode="light" data-preset="soft">
     <body class="r-root r-m-0">
       <slot />
     </body>
   </html>
   ```
4. Self-host fonts in `public/fonts/` (SIL OFL 1.1, never load from Google Fonts):
   - Default (`soft`): `onest-latin-{400,500,600}-normal.woff2`
   - `editorial` preset: add `eb-garamond-latin-{400,500,600}-normal.woff2` and `eb-garamond-latin-400-italic.woff2`
   - `technical` preset: add `ibm-plex-sans-latin-{400,500,600}-normal.woff2`

## 3. Themes, presets, and tokens

- **Built-in colour themes** (`data-theme`): `dusk` (default), `peony`, `pistachio`, `apricot`, `lagoon`, `stone`.
- **Modes** (`data-mode`): `light` or `dark` (works on `<html>` or any wrapper section).
- **Design presets** (`data-preset`):
  - `soft`: Onest rounded sans, `--radius: 12px`, relaxed spacing.
  - `editorial`: EB Garamond serif `--font-display` + Onest body, pill controls (`--radius-control`), round cards (`--radius: 28px`), generous vertical rhythm.
  - `technical`: IBM Plex Sans, `--radius: 6px`, compact spacing.
- **Custom brand theme (2 lines of CSS)**:
  ```css
  [data-theme="brand"] {
    --primary: #d97757;
    --accent: #7da68a;
  }
  ```
  All surface, tint, border, and high-contrast ink tokens are derived automatically in light and dark mode with `color-mix()`.
- **Custom button radius**: override `--radius-btn` (for example `999px` for pill buttons or `4px` for sharp buttons) without changing card corners. Use `--radius-control` to change buttons, inputs, selects, button groups, and badges together.

## 4. Layout and typography utilities

Use built-in classes in `rombo.css` instead of writing custom layout CSS:

- **Containers and sections**: `.r-container` (`max-width: var(--container)` with shared `--container-px` horizontal padding matching `Navbar`, full-width `Hero`, `MediaText`, `CtaBanner`, and `Footer`), `.r-container--narrow` (760px), `.r-container--wide` (1440px), `.r-section` (`--sm`, `--lg`, `--panel`, `--tint`, `--surface`).
- **Full-bleed vs wrapped blocks**:
  - `Navbar`, `Hero` (`layout="full"`), `MediaText` (`layout="full"`), `CtaBanner` (`layout="full"`), `Banner` (`layout="full"`), and `Footer` (`layout="full"`) include their own outer padding and internal container. Do not wrap them in `.r-container`.
  - Width-fluid content blocks (`SectionHeader`, `FeatureGrid`, `LogoCloud`, `PricingTable`, `ComparisonTable`, `TestimonialsSection`, `FaqSection`, `Gallery`, `Timeline`, `ContactForm`) should be wrapped in `<section class="r-section"><div class="r-container">...</div></section>`.
- **Grids and splits**: `.r-split` (`--wide-left`, `--wide-right`), `.r-grid`, `.r-grid-2`, `.r-grid-3`, `.r-grid-4`, plus explicit responsive columns `.r-cols-1`..`.r-cols-6` with `.r-md-cols-1`..`.r-md-cols-4` (`<= 1024px`) and `.r-sm-cols-1`..`.r-sm-cols-3` (`<= 640px`).
- **Stacks, rows, and responsive actions**: `.r-stack`, `.r-row`, `.r-actions` (`--stack`, `--stretch`, `--center`, `--end`), `.r-gap-{1,2,3,4,6,8}`.
- **Typography**: `.r-prose`, `.r-display-{xl,lg,md,sm}`, `.r-eyebrow`, `.r-lead`, `.r-accent-text`, `.r-leading-{tight,snug,normal,relaxed}`, `.r-measure-{sm,,lg}`, `.r-balance`, `.r-pretty`, `.r-text-{left,center,right}`.
- **Sticky navbar anchor offset**: `.r-scroll-mt` (uses `--scroll-offset`, default `88px`, applied automatically to elements with `id` inside `.r-root`).

## 5. Key component rules

- **Tone consistency**: `surface` paints `--surface`, `page` paints `--page`, `tint` paints `--tint`, and `primary` paints `--primary`.
- **Optional borders**: `Navbar`, `Footer`, `Card`, `Banner`, and `LogoCloud` accept `bordered={false}` to remove their default border.
- **Buttons**: Use `variant="primary" | "soft" | "outline" | "ghost"` (one primary button per area) and `ButtonGroup` for segmented view switchers or toggles.
- **Icons**: Use `<Icon name="..." />` with Rombo's role-based names (`add`, `remove`, `done`, `forward`, `back`, `copy`, `share`, `calendar`, `search`, `settings`, `user`, `theme-dark`, `theme-light`, `play`, `pause`, `stop`, `volume`, etc.). Never invent Lucide/Heroicon names like `arrow-right` or `check`.
- **Forms**: All form controls (`Input`, `Select`, `Checkbox`, `Switch`, `Range`, `RadioGroup`, `FileInput`, `DatePicker`) support `hint`, `error`, and `disabled`. Use `<Input icon="search" />` with `slot="action"` for search bars.
