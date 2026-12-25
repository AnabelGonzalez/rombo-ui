// Builds the component registry the MCP server reads: one JSON file per component in registry/,
// plus base.json (styles and setup), index.json (the list) and registry.json (everything in one file).
// Run with `npm run registry`. It reads src/docs and src/components, so never edit registry/ by hand.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { order } from '../src/docs/order.ts';
import { toMarkdown, componentFileOf } from '../src/docs/markdown.ts';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const pkg = JSON.parse(read('package.json'));

// Where each source file goes in a user's project (see the Install page).
const target = (src) => src.replace(/^src\//, 'src/rombo/');

// A component file plus every component and helper it imports, found by following the imports.
// `extra` adds helpers that only the user's own code imports.
function filesFor(entry, extra = []) {
  const found = new Map();
  const visit = (src) => {
    if (found.has(src)) return;
    const text = read(src);
    found.set(src, text);
    for (const [, name] of text.matchAll(/from '\.\/(\w+)\.astro'/g)) visit(`src/components/${name}.astro`);
    for (const [, name] of text.matchAll(/from '\.\.\/lib\/([\w-]+)'/g)) visit(`src/lib/${name}.ts`);
    for (const [, name] of text.matchAll(/from '\.\/([\w-]+)'/g)) if (src.startsWith('src/lib/')) visit(`src/lib/${name}.ts`);
  };
  visit(entry);
  extra.forEach(visit);
  return [...found].map(([src, content]) => ({ path: target(src), content }));
}

const base = {
  name: 'Base styles and setup',
  slug: 'base',
  summary: 'Needed once per project before any component: the stylesheet, the import alias and the fonts.',
  steps: [
    'Save the files below at the paths given.',
    'Add the alias to tsconfig.json: "compilerOptions": { "baseUrl": ".", "paths": { "rombo/*": ["src/rombo/*"] } }.',
    "Import the styles once in the main layout: import 'rombo/styles/rombo.css';",
    'Set a theme on <html>: data-theme="dusk" (or peony, pistachio, apricot, lagoon, stone) and data-mode="light" or "dark". Add class="r-root r-m-0" to <body> (r-m-0 resets default browser body margins for edge-to-edge layouts).',
    // {origin} is filled in by the MCP server with its own address, which also serves the font files.
    'Fonts: download these three files into public/fonts/, keeping their names: ' +
      [400, 500, 600].map((w) => `{origin}/fonts/onest-latin-${w}-normal.woff2`).join(', ') +
      '. For example: curl --create-dirs -o public/fonts/onest-latin-400-normal.woff2 {origin}/fonts/onest-latin-400-normal.woff2',
  ],
  fonts: [400, 500, 600].map((w) => ({
    weight: w,
    path: `public/fonts/onest-latin-${w}-normal.woff2`,
    url: `{origin}/fonts/onest-latin-${w}-normal.woff2`,
  })),
  files: [{ path: 'src/rombo/styles/rombo.css', content: read('src/styles/rombo.css') }],
};

// First pass: map component Astro filenames to slugs so we can record example dependencies.
const rawDocs = [];
const fileToSlug = new Map();
for (const slug of order) {
  const doc = (await import(`../src/docs/${slug}/meta.ts`)).default;
  const source = (file) => read(`src/docs/${slug}/${file}.astro`);
  const file = componentFileOf(doc, source);
  fileToSlug.set(file, slug);
  rawDocs.push({ slug, doc, source, file });
}

const components = [];
for (const { slug, doc, source, file } of rawDocs) {
  // Helpers the examples import, such as rombo/lib/toast for the toast() function.
  const libs = doc.examples.flatMap((e) => [...source(e.file).matchAll(/rombo\/lib\/([\w-]+)/g)].map((m) => `src/lib/${m[1]}.ts`));
  const files = filesFor(`src/components/${file}`, libs);
  const examples = doc.examples.map((e) => {
    const code = (e.code ?? source(e.file)).trim();
    const deps = [...new Set(
      [...code.matchAll(/rombo\/components\/(\w+\.astro)/g)]
        .map((m) => fileToSlug.get(m[1]))
        .filter((s) => s && s !== slug)
    )];
    return { title: e.title, text: e.text, code, dependencies: deps };
  });
  const exampleDependencies = [...new Set(examples.flatMap((e) => e.dependencies))];
  components.push({
    name: doc.name,
    slug,
    group: doc.group,
    summary: doc.summary,
    import: `import ${file.replace('.astro', '')} from 'rombo/components/${file}';`,
    props: doc.props,
    slots: doc.slots ?? [],
    events: doc.events ?? [],
    examples,
    exampleDependencies,
    a11y: doc.a11y,
    docs: toMarkdown(doc, source),
    files,
  });
}

// Extract icon names from src/lib/icons.ts for the MCP icons guide.
const iconNames = [...read('src/lib/icons.ts').matchAll(/^\s*'([\w-]+)':/gm)].map((m) => m[1]);

const guides = {
  layout: {
    title: 'Layout, spacing, and typography classes',
    summary: 'Plain CSS classes in rombo.css for composing pages without custom CSS boilerplate.',
    body: [
      '### Body setup',
      '- Add `class="r-root r-m-0"` to `<body>` for base typography, theme background, focus rings, and zero browser body margin (required for edge-to-edge full-width heroes and footers).',
      '',
      '### Containers and sections',
      '- `.r-container`: Centered max-width `var(--container)` (1280px) with responsive side padding. Modifiers: `.r-container--narrow` (760px), `.r-container--wide` (1440px).',
      '- `.r-section`: Responsive vertical padding (`clamp(40px, 7vw, 88px)`). Modifiers: `.r-section--sm`, `.r-section--lg`, `.r-section--panel`, `.r-section--tint`, `.r-section--surface`.',
      '',
      '### Grids, splits, stacks, and rows',
      '- `.r-split`: Responsive 2-column grid (collapses at 768px). Modifiers: `.r-split--wide-left` (1.35fr / 1fr), `.r-split--wide-right` (1fr / 1.35fr).',
      '- `.r-grid`: Auto-fit responsive grid (`min(260px, 100%)`). Fixed grids: `.r-grid-2`, `.r-grid-3`, `.r-grid-4` (collapse cleanly on smaller screens).',
      '- `.r-stack`: Vertical CSS grid (`gap: 16px`, override with `.r-gap-*`).',
      '- `.r-row`: Wrapping horizontal flex row (`align-items: center; gap: 12px`).',
      '- Alignment: `.r-align-center`, `.r-justify-between`, `.r-text-center`.',
      '',
      '### Media and surfaces',
      '- `.r-media`: Rounded frame (`overflow: clip; border-radius: var(--radius)`) with `object-fit: cover` on `img`, `video`, or `picture`. Ratios: `.r-media--square`, `.r-media--4-3`, `.r-media--4-5`, `.r-media--16-9`.',
      '- `.r-surface` (alias `.r-box`): Bordered card surface with `--radius` and `--surface` background.',
      '- `.r-sr-only` (alias `.r-sr`): Screen-reader-only text.',
      '',
      '### Typography',
      '- `.r-prose`: Styles `h1`-`h6`, paragraphs (`max-width: 68ch`), lists, links, blockquotes, inline `code`, `pre`, and `hr`.',
      '- `.r-eyebrow`: Small uppercase muted label above a heading.',
      '- `.r-lead`: Larger intro paragraph (`max-width: 58ch`, muted ink).',
      '- `.r-accent-text`: Inline italic display accent (`font-family: var(--font-display)`).',
      '- `.r-muted`: Secondary muted ink (`--ink-muted`).',
      '',
      '### Spacing scale (4px base)',
      '- Tokens: `--space-1` (4px), `--space-2` (8px), `--space-3` (12px), `--space-4` (16px), `--space-6` (24px), `--space-8` (32px), `--space-12` (48px), `--space-16` (64px).',
      '- Helpers: `.r-gap-{1,2,3,4,6,8}`, `.r-p-{0,2,3,4,6,8}`, `.r-px-{2,3,4,6,8}`, `.r-py-{2,3,4,6,8}`, `.r-mt-{2,3,4,6,8,12}`, `.r-mb-{2,3,4,6,8,12}`, `.r-m-0`, `.r-mx-auto`.',
    ].join('\n'),
  },
  themes: {
    title: 'Themes and CSS tokens',
    summary: 'Six built-in two-colour themes with light and dark mode, plus custom theme overrides.',
    body: [
      '### Built-in themes (`data-theme` on `<html>` or any wrapper)',
      '- `dusk` (default): periwinkle blue (`#a1b3f9`) and warm yellow (`#f8d277`)',
      '- `peony`: soft pink (`#f6a9c4`) and mint (`#a8dcc9`)',
      '- `pistachio`: sage green (`#b9d98c`) and coral (`#f7b6a2`)',
      '- `apricot`: warm peach (`#fbb98b`) and sky blue (`#a5cdf0`)',
      '- `lagoon`: seafoam (`#93d5d0`) and blush (`#f6c0c8`)',
      '- `stone`: neutral grey (`#d4d6dc`) and mist (`#e6e7eb`)',
      '',
      '### Light and dark mode (`data-mode`)',
      '- Set `data-mode="light"` or `data-mode="dark"` on `<html>` (or any wrapper).',
      '',
      '### Core CSS variables',
      '- Theme colours: `--primary`, `--accent`, `--on-color`',
      '- Surfaces & ink: `--page`, `--panel`, `--surface`, `--tint`, `--on-tint`, `--border`, `--border-strong`, `--ink`, `--ink-muted`',
      '- Status: `--success`, `--warning`, `--danger`, `--success-ink`, `--danger-ink`',
      '- Typography & geometry: `--font-sans` (Onest), `--font-display` (defaults to `--font-sans`), `--font-mono`, `--container` (1280px), `--radius-sm` (6px), `--radius` (12px), `--radius-full` (999px)',
    ].join('\n'),
  },
  icons: {
    title: 'Icons',
    summary: `${iconNames.length} built-in 24px 2px-stroke icons rendered via CSS masks.`,
    body: [
      'Use `<Icon name="..." />` (optional `size="sm"`, `motion="nudge" | "spin" | "pop" | "wiggle"`, `loop`, `label`).',
      '',
      `### Available icon names (${iconNames.length})`,
      iconNames.map((n) => `\`${n}\``).join(', '),
    ].join('\n'),
  },
  setup: {
    title: 'Project setup',
    summary: base.summary,
    body: base.steps.map((s, i) => `${i + 1}. ${s}`).join('\n'),
  },
};

const index = components.map(({ name, slug, group, summary, exampleDependencies }) => ({ name, slug, group, summary, exampleDependencies }));
for (const dir of ['registry/', 'public/registry/']) {
  const out = new URL(dir, root);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(new URL('components/', out), { recursive: true });
  const write = (path, data) => writeFileSync(new URL(path, out), JSON.stringify(data, null, 2) + '\n');
  for (const c of components) write(`components/${c.slug}.json`, c);
  write('base.json', base);
  write('guides.json', guides);
  write('index.json', { name: 'Rombo UI', version: pkg.version, components: index });
  write('registry.json', { name: 'Rombo UI', version: pkg.version, base, guides, components });
}
console.log(`Registry: ${components.length} components written to registry/ and public/registry/`);
