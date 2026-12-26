/** Reads the component docs in src/docs and builds the docs navigation. */
import type { ComponentDoc } from '../docs/types';
import { order } from '../docs/order';
import { componentFileOf, toMarkdown as markdownOf } from '../docs/markdown';

/** Set this to the GitHub repository once it exists, for example 'https://github.com/you/rombo-ui'. */
export const repo = 'https://github.com/AnabelGonzalez/rombo-ui';
/** Set this to the MCP server address after you deploy it, for example 'https://rombo-ui-mcp.you.workers.dev/mcp'. */
export const mcpUrl = 'https://mcp.romboui.com/mcp';

const metas = import.meta.glob<{ default: ComponentDoc }>('../docs/*/meta.ts', { eager: true });
const raws = import.meta.glob<string>('../docs/*/*.astro', { eager: true, query: '?raw', import: 'default' });
const mods = import.meta.glob<{ default: any }>('../docs/*/*.astro', { eager: true });

export const components: ComponentDoc[] = order.map((slug) => metas[`../docs/${slug}/meta.ts`].default);
export const exampleSource = (slug: string, file: string) => raws[`../docs/${slug}/${file}.astro`].trim();
export const exampleComponent = (slug: string, file: string) => mods[`../docs/${slug}/${file}.astro`].default;

/** File name of the component itself, such as Button.astro. */
export const componentFile = (d: ComponentDoc) => componentFileOf(d, (f) => exampleSource(d.slug, f));

export interface NavItem { title: string; href: string; group: string }
export const guides: NavItem[] = [
  { title: 'Introduction', href: '/docs/', group: 'Getting started' },
  { title: 'Install', href: '/docs/install/', group: 'Getting started' },
  { title: 'Themes', href: '/docs/themes/', group: 'Getting started' },
  { title: 'Classes & typography', href: '/docs/spacing/', group: 'Getting started' },
  { title: 'Icons', href: '/docs/icons/', group: 'Getting started' },
  { title: 'For AI agents', href: '/docs/agents/', group: 'Getting started' },
  { title: 'MCP server', href: '/docs/mcp/', group: 'Getting started' },
];
const groupOrder = ['Blocks', 'Forms', 'Actions', 'Display', 'Navigation', 'Feedback'] as const;
export const pages: NavItem[] = [
  ...guides,
  ...groupOrder.flatMap((g) => components.filter((c) => c.group === g).map((c) => ({ title: c.name, href: `/docs/${c.slug}/`, group: g }))),
];
export const groups = ['Getting started', ...groupOrder].map((name) => ({ name, items: pages.filter((p) => p.group === name) }));

/** Plain text version of a component page, for "Copy for AI" and the .md files. */
export const toMarkdown = (d: ComponentDoc) => markdownOf(d, (f) => exampleSource(d.slug, f));
