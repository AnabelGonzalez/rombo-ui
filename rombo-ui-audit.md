# Rombo UI codebase audit

26 December 2026 · Rombo UI 0.1.0 · Astro 7.4.14

## Release decision

**Fix the npm package and TypeScript configuration editor before release.** In isolated tests, the packaged CLI failed to start and the source CLI silently changed existing TypeScript file patterns. Fix these before directing new users to the homepage installation command.

This review covered 53 documented components, the separate Icon entry, shared CSS, Astro examples, documentation, CLI, registry and MCP source. Paths and line numbers refer to the working tree at review time. No fixes were applied as part of the audit.

| Priority | Finding | Evidence |
| --- | --- | --- |
| Critical | npm excludes the registry required by every CLI command | Reproduced with a locally packed archive |
| Critical | CLI can silently corrupt TypeScript configuration | Reproduced in a disposable consumer project |
| High | Live chart updates insert unescaped text into HTML | Source review |
| High | Charts can display stale data and misleading values | Source review |
| High | CLI and MCP resolve names and example dependencies differently | Source review and local bundle checks |

## 1. Release blockers

### Missing registry in the npm package

The CLI reads `registry/registry.json` at startup in `bin/cli.mjs:15`. The prepack script generates it, but `.gitignore:19` excludes the registry and the package has no explicit distribution file list. The tested archive omitted the file. Even the `list` command failed with `ENOENT`.

The local package was about 8.5 MB compressed. It included the 7.49 MB Phasekit demo video and other sample media.

**Reproduction.** Run in a disposable copy of the repository after installing dependencies.

```sh
archive=$(npm pack --silent | tail -n 1)
tar -tzf "$archive" | grep 'package/registry/registry.json'
tar -xzf "$archive"
node package/bin/cli.mjs list
```

**Recommended change.** Add an explicit distribution list to `package.json` and test the resulting archive in a clean consumer project.

```json
{
  "files": [
    "bin/",
    "registry/registry.json",
    "public/fonts/",
    "README.md",
    "LICENSE"
  ]
}
```

Verify that the packaged CLI runs `list`, `init`, `add hero button` and `add --all`. Confirm the archive contains the font licence and required font files, and excludes demo media. The audit tested a local package build, not a published npm release.

### TypeScript configuration corruption

In `bin/cli.mjs:51–56`, the CLI removes apparent comments with a regular expression before parsing JSON. It can treat wildcard paths inside strings as comments and rewrite valid configuration.

**Reproduction.** Use the source CLI in a temporary directory so the missing packaged registry does not mask this issue.

```sh
cli="$PWD/bin/cli.mjs"
work=$(mktemp -d)
(
  cd "$work" || exit 1
  printf '%s\n' '{"include":["src/**/*","types/**/*"]}' > tsconfig.json
  node "$cli" init
  cat tsconfig.json
)
```

| Before | After |
| --- | --- |
| `src/**/*` | `src*` |
| `types/**/*` | `types*` |

The CLI reported success. A separate test with an existing wildcard alias produced a manual configuration warning.

**Recommended change.** Use a JSONC-aware editor that changes only the required property. Preserve comments, formatting, wildcard paths and existing aliases. Respect the existing base URL. If the file cannot be safely edited, leave it untouched and show the change the user needs to make.

## 2. CSS duplication and maintainability

The scan covered 1,309 rules across the shared stylesheet, components and pages. It found 26 groups of identical declaration blocks longer than 50 characters after normalising whitespace and declaration order. These groups are candidates for review. Matching declarations can serve different design purposes.

| Location | Finding | Suggested change |
| --- | --- | --- |
| `BarChartCard.astro:163–166` and `LineChartCard.astro:210–213` | Matching label, value and tooltip styles | Share chart layout rules so the baselines stay aligned |
| `FeatureGrid.astro:57–59` and `TestimonialsSection.astro:59–61` | Identical heading container, title and description | Extract a shared heading recipe |
| `Table.astro:88` and `ComparisonTable.astro:80` | Matching table wrappers | Share the wrapper styles |
| `Footer.astro:103,112` | Repeated link styling | Group selectors locally |
| `Steps.astro:41` and `Timeline.astro:50` | Matching active markers | Share marker tokens where the states should remain consistent |
| `rombo.css:300–301` | Identical row and action layouts | Keep both public class names and group their base selectors |
| Hero and MediaText | Similar layout, spacing and colour handling | Review shared section primitives while preserving intentional differences |
| Card, FeatureGrid and PricingTable | Repeated primary and tinted surface declarations | Consider shared surface variants |

For example, preserve the action modifiers while combining the base rules.

```css
.r-row,
.r-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}
```

The shared stylesheet was 45,539 bytes uncompressed. Prioritise consistency over reducing the file size. If the source is split into tokens, themes, presets, typography, layout, utilities, forms, buttons, icons, motion and charts, continue shipping one compiled `rombo.css`. Check that copying an individual component still brings in every style it needs.

## 3. Component bugs and inconsistencies

### Chart cards

The chart baselines aligned in the restored Relay example. The following issues concern rendering, updates and accessibility.

| Finding | Impact and recommended fix |
| --- | --- |
| Bar heights have an 8% minimum in `BarChartCard.astro:56,148` | Zero appears positive. Render zero at the baseline and preserve the button’s hit area separately. |
| Initial tooltips round to integers at line 57, while updates use two decimals at line 149 | The same amount can display differently before and after an update. Share one formatter. |
| Bar updates require a nonempty array and an existing chart at lines 134–136 | An empty update leaves old bars visible. A chart initially without data cannot create its missing plot. |
| Line updates require two or more points in `LineChartCard.astro:173–176` | Zero or one point leaves the old series visible. Define an empty state and a single point state. |
| Line axis updates require labels at lines 195–199 | Old labels can survive a dataset change. Clear or rebuild the axis when the labels change. |
| Both trend updaters change the icon and number but leave the screen reader direction unchanged | A rise can still be announced as a fall. Update visible and accessible text together. |
| Line chart buttons use `role="listitem"` | Preserve native button semantics by placing each button inside a list item. |
| Dynamic labels and tooltips are interpolated into `innerHTML` in `BarChartCard.astro:146–153` and `LineChartCard.astro:191–199` | Treat external labels as text. Build elements with DOM APIs and use `textContent` and attribute setters. |

Share data normalisation, number formatting, trend updates and safe DOM rendering. Test initial rendering and live updates with the same fixtures. Include zero, cents, long labels, missing labels, empty arrays, a single point and trend reversals.

### DatePicker

The Today button now respects date bounds. Keyboard navigation still needs attention. In `DatePicker.astro:239–249`, the arrow handler changes the month and redraws the grid before checking whether the new day is selectable. Lines 176–180 only focus an enabled target. At a boundary the previously focused day can disappear without a replacement.

Check the proposed date against the bounds before rerendering. Test the first and last permitted dates, including month boundaries, with all four arrow keys and Escape.

### Tabs, ButtonGroup and component lifecycle

- `Tabs.astro:33` passes the starting index to `src/lib/segment.ts`, which reads the selected button’s dimensions. Guard empty lists and invalid indexes before measuring.
- ButtonGroup clamps the selected index but can start on a disabled item. Select the first enabled option and define behaviour when every option is disabled.
- Tabs, ButtonGroup and DatePicker retain a ready flag after disconnecting observers or listeners. Test removing and reinserting the same element. Reinitialisation should restore listeners exactly once.

### Themes

- In `src/styles/rombo.css:22–49`, a themed child with explicit light mode can still match the more specific dark ancestor rule. Add tests for both nesting directions.
- The fixed dark `--on-color` token limits contrast with dark custom primary colours. Document the supported palette and foreground overrides.
- Success, warning and danger colours are fixed independently of the two brand colours. Clarify this in the theme guide.
- Prefer shared typography and spacing tokens where components are expected to match.

## 4. Documentation corrections

| Source | Correction |
| --- | --- |
| `mcp/README.md` | Document all five tools, including `get_components` and `get_guide`. The Worker serves dedicated font assets from `mcp/assets`. |
| `README.md` | Match Astro 7.4.14’s declared Node minimum of 22.23.4. Update the font inventory and remove the obsolete instruction to set the already configured repository URL. |
| `src/pages/docs/install.astro:31,44,71` | Use one consistent inventory of ten WOFF2 files across Onest, Newsreader and IBM Plex Sans, plus the licence. Explain which fonts belong to each preset. |
| `bin/cli.mjs` | Update the init help to describe all three font families. |
| `src/pages/docs/themes.astro:47` | Specify which tokens derive from primary and accent colours and which remain fixed. |
| Chart documentation | Align promises about exact values and live updates with the implemented formatter and empty state behaviour. |
| `src/docs/expand-card/meta.ts:17` | Mark the clay image path as a placeholder or provide the asset for people copying the example. |

### Guides to add

1. Updating a project while protecting edits to copied components.
2. Migrating Segmented to ButtonGroup, including the new event detail shape.
3. Migrating StatCard to LineChartCard or BarChartCard.
4. Breaking changes, compatibility and a versioned changelog.
5. Custom themes, contrast checks and nested modes.
6. Responsive layouts and component composition recipes.
7. Live data, keyboard behaviour and common installation failures.

## 5. MCP and CLI consistency

| Requested name | MCP | CLI |
| --- | --- | --- |
| ButtonGroup | Supported | Supported |
| Segmented | Resolves to ButtonGroup | Unsupported |
| StatCard | Resolves to LineChartCard | Unsupported |
| LineChartCard | Supported | Supported |
| BarChartCard | Supported | Supported |
| Icon | Supported | Supported |

Use a shared name resolver for the CLI and MCP. When an old name maps to a changed API, include a migration note.

**Example dependencies.** Thirteen entries have examples that import more components than their implementations require. The affected entries are Hero, SectionHeader, MediaText, FaqSection, CtaBanner, Input, Card, Tooltip, RollingNumber, Navbar, EmptyState, Dialog and Drawer.

For example, `npx rombo-ui add hero` installs Hero’s implementation dependencies, but the documented example also imports Button. Drawer examples additionally require Input. Offer a CLI equivalent of MCP’s `include_example_deps` option or show the full install command alongside each example.

Local MCP bundle checks resolved all documented example imports with setup and example dependencies enabled. The catalogue contained 53 entries plus Icon. The deployed Worker was outside the scope of this review.

## 6. Optimisation opportunities

| Change | Impact | Effort |
| --- | --- | --- |
| Explicit npm package file list | Very high | Low |
| Review whether Astro can move out of CLI runtime dependencies | High | Low |
| Shared CLI and MCP component resolver | High | Medium |
| Shared chart rendering helpers | High | Medium |
| Modular internal CSS with a single distributed file | High | Medium |
| Shared section styles | Medium | Low |
| Generate font inventories and component counts from one source | Medium | Low |
| Review which registry copies consumers actually need | Medium | Low |
| Automatically validate documentation examples | High | Medium |

## 7. Regression tests

| Test | Acceptance criteria |
| --- | --- |
| Packed installation | Install the generated archive into a clean project. Run all commands and check the registry, fonts and licence. |
| Existing projects | Preserve aliases, comments, globs, base URLs and user edits. A second init produces no unexpected changes. |
| Component compilation | Build every component and its documented examples from just the supplied files. |
| Registry consistency | Compare source metadata, props, imports, CLI output and MCP bundles. |
| Visual regression | Capture the four example sites at fixed viewport sizes with deterministic data and settled animations. |
| Responsive layouts | Check menus, button wrapping, page overflow, map visibility and chart alignment. |
| Accessibility | Exercise keyboard focus, screen reader labels, reduced motion and theme contrast. |
| Chart updates | Verify empty, single point, decimal and trend reversal cases, including accessible text. |
| MCP integration | Test all five tools, both supported protocol modes and font downloads against a running Worker. |

Use the existing Astro sites as visual fixtures. Overprint covers estimates and validation. Phasekit covers audio controls and responsive keys. Relay covers mixed charts, pricing and customer replies. Tarn & Timber covers the map, day selector, calendar and trip total.

## 8. Recommended implementation order

### Phase 1. Release blockers

- [ ] Include the registry in the package and exclude sample media.
- [ ] Replace the configuration editor and add preservation tests.
- [ ] Make dynamic chart rendering safe and correct stale or misleading values.
- [ ] Correct installation instructions and verify them against the packed CLI.

### Phase 2. Consistency

- [ ] Consolidate repeated CSS and chart helpers.
- [ ] Share name resolution and document example dependencies.
- [ ] Standardise component teardown and reconnection.
- [ ] Fix keyboard navigation and accessible trend descriptions.
- [ ] Publish migration guidance.

### Phase 3. Production readiness

- [ ] Run installation, registry and documentation checks in continuous integration.
- [ ] Add visual regression coverage for the four example sites.
- [ ] Set package and page performance budgets.
- [ ] Maintain a compatibility table and changelog.

## Review limits

The packaging and configuration failures were reproduced in temporary projects. Other component findings came from source inspection and local registry checks. The review did not include a full browser accessibility assessment, testing of the deployed MCP service or verification of a live npm release.
