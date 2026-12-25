// Core read-only functions over the bundled Rombo UI registry.
// index.ts registers these as MCP tools.
import registry from '../../registry/registry.json' with { type: 'json' };

type Component = (typeof registry.components)[number];
export type GuideTopic = keyof typeof registry.guides;

const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1);

/** Finds a component by slug or name, ignoring case, spaces and dashes. */
export function findComponent(name: string): Component | undefined {
  const key = name.toLowerCase().replace(/[\s_-]+/g, '');
  return registry.components.find((c) => c.slug.replace(/-/g, '') === key || c.name.toLowerCase().replace(/\s+/g, '') === key);
}

interface IntentRule {
  match: RegExp;
  boost?: Record<string, number>;
  penalize?: Record<string, number>;
  note?: string;
}

const intentRules: IntentRule[] = [
  {
    match: /\b(quote\s*request|request\s*(a\s*)?quote|price\s*quote|estimate|enquir\w*|inquir\w*)\b/i,
    boost: { 'contact-form': 12, input: 4, select: 3 },
    penalize: { 'testimonials-section': 6 },
    note: 'Tip: For a customer quote request or project enquiry form, use `contact-form` (or compose `input`, `select`, and `button`). `testimonials-section` is for customer review quotes.',
  },
  {
    match: /\b(mobile\s*nav\w*|hamburger|top\s*bar|site\s*header|header\s*nav\w*|nav\s*bar)\b/i,
    boost: { navbar: 12, drawer: 4 },
  },
  {
    match: /\b(monthly|annual|yearly|pricing|billing|plans?)\b/i,
    boost: { 'pricing-table': 10 },
  },
  {
    match: /\b(appointment|booking|calendar|date\s*picker|availability|schedule)\b/i,
    boost: { 'contact-form': 8, input: 4, select: 3 },
    note: 'Note: Rombo UI does not include a calendar or live availability picker. For a booking enquiry form, use `contact-form` (or compose `input`, `select`, and `button`).',
  },
  {
    match: /\b(layout|utilit\w*|spacing|grid|split|container|typography|prose|margin|padding|css\s*class\w*)\b/i,
    note: 'Guide available: call `get_guide` with `topic: "layout"` for Rombo UI layout, grid, split, media, typography, and spacing classes (`.r-container`, `.r-section`, `.r-split`, `.r-grid`, `.r-stack`, `.r-row`, `.r-media`, `.r-prose`).',
  },
  {
    match: /\b(theme\w*|colour\w*|color\w*|dark\s*mode|palette|tokens?)\b/i,
    boost: { 'theme-switch': 8 },
    note: 'Guide available: call `get_guide` with `topic: "themes"` for all 6 built-in themes and CSS tokens.',
  },
  {
    match: /\b(icon\w*|svg\s*icon\w*)\b/i,
    note: 'Guide available: call `get_guide` with `topic: "icons"` for the full list of built-in icon names.',
  },
  {
    match: /\b(saas|landing\s*page|marketing\s*page|home\s*page)\b/i,
    boost: { hero: 8, 'pricing-table': 8, 'feature-grid': 7, navbar: 6, 'cta-banner': 5, 'faq-section': 4, footer: 4 },
    note: 'Suggested SaaS landing page composition: `navbar`, `hero` (`layout="full"` with an interactive product preview in `slot="media"`), `feature-grid`, `pricing-table`, `testimonials-section`, `faq-section`, `cta-banner`, and `footer` (`layout="full"`). Call `get_components` to fetch them in one deduplicated batch.',
  },
];

/** Ranks components by query words plus intent rules for common real-world queries. */
export function search(query: string) {
  const q = words(query);
  const activeRules = query.trim() ? intentRules.filter((r) => r.match.test(query)) : [];
  const scored = registry.components.map((c) => {
    const name = words(`${c.name} ${c.slug}`);
    const body = words([
      c.summary,
      c.group,
      ...c.props.map((p) => `${p.name} ${p.description}`),
      ...(c.slots ?? []).map((s) => `${s.name} ${s.description}`),
      ...(c.examples ?? []).map((e) => `${e.title} ${e.text}`),
    ].join(' '));
    let score = q.reduce((n, w) => n + (name.some((x) => x.startsWith(w)) ? 3 : 0) + (body.some((x) => x.startsWith(w)) ? 1 : 0), 0);
    for (const rule of activeRules) {
      score += rule.boost?.[c.slug] ?? 0;
      score -= rule.penalize?.[c.slug] ?? 0;
    }
    return { c, score };
  });
  const hits = q.length ? scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score) : scored;
  return {
    results: hits.map(({ c }) => ({ name: c.name, slug: c.slug, group: c.group, summary: c.summary })),
    notes: activeRules.map((r) => r.note).filter((n): n is string => Boolean(n)),
  };
}

export function listText(res: ReturnType<typeof search>, query: string) {
  const parts: string[] = [];
  if (res.notes.length) parts.push(res.notes.join('\n\n'));
  if (!res.results.length) {
    parts.push(`No Rombo UI component matches "${query}". The components are: ${registry.components.map((c) => c.slug).join(', ')}.`);
  } else {
    parts.push(res.results.map((r) => `- ${r.name} (slug: ${r.slug}, ${r.group}): ${r.summary}`).join('\n'));
  }
  return parts.join('\n\n');
}

export function docsText(c: Component) {
  const deps = c.exampleDependencies ?? [];
  if (!deps.length) return c.docs;
  return `${c.docs}\n\n## Example dependencies\n\nThe documented examples also import: ${deps.map((d) => `\`${d}\``).join(', ')}. Pass \`include_example_deps: true\` to \`get_component_files\` or \`get_components\` to bundle them automatically.`;
}

const fence = (path: string, content: string) => `### ${path}\n\n\`\`\`${path.split('.').pop()}\n${content.trimEnd()}\n\`\`\``;

/** Collects deduplicated files, imports, fonts, and setup steps for one or more components. */
export function bundleComponents(
  requestedNames: string[],
  includeSetup: boolean,
  includeExampleDeps: boolean,
  origin: string,
) {
  const matched: Component[] = [];
  const seenSlugs = new Set<string>();
  const missing: string[] = [];

  const addBySlug = (c: Component) => {
    if (seenSlugs.has(c.slug)) return;
    seenSlugs.add(c.slug);
    matched.push(c);
    if (includeExampleDeps) {
      for (const depSlug of c.exampleDependencies ?? []) {
        const dep = findComponent(depSlug);
        if (dep) addBySlug(dep);
      }
    }
  };

  for (const name of requestedNames) {
    const c = findComponent(name);
    if (c) addBySlug(c);
    else missing.push(name);
  }

  const fileMap = new Map<string, string>();
  if (includeSetup) {
    for (const f of registry.base.files) fileMap.set(f.path, f.content);
  }
  for (const c of matched) {
    for (const f of c.files) {
      if (!fileMap.has(f.path)) fileMap.set(f.path, f.content);
    }
  }

  const files = [...fileMap].map(([path, content]) => ({ path, content }));
  const setupSteps = includeSetup ? registry.base.steps.map((s) => s.replaceAll('{origin}', origin)) : [];
  const fonts = includeSetup
    ? registry.base.fonts.map((f) => ({ weight: f.weight, path: f.path, url: f.url.replaceAll('{origin}', origin) }))
    : [];

  return {
    components: matched.map((c) => ({ name: c.name, slug: c.slug, import: c.import, exampleDependencies: c.exampleDependencies ?? [] })),
    missing,
    setupSteps,
    fonts,
    files,
  };
}

export function filesText(c: Component, includeSetup: boolean, includeExampleDeps: boolean, origin: string) {
  const bundle = bundleComponents([c.slug], includeSetup, includeExampleDeps, origin);
  const parts: string[] = [];
  if (includeSetup) {
    parts.push(`## ${registry.base.name}\n\n${registry.base.summary}\n\n${bundle.setupSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}`);
  }
  const imports = bundle.components.map((x) => x.import).join('\n');
  parts.push(
    `## ${c.name}\n\nSave each file at its path, keeping any file that is already there. Then use it with:\n\n\`\`\`astro\n${imports}\n\`\`\`` +
      (includeSetup ? '' : '\n\nIf the project has no src/rombo/styles/rombo.css yet, call this tool again with include_setup set to true.'),
  );
  parts.push(...bundle.files.map((f) => fence(f.path, f.content)));
  return parts.join('\n\n');
}

export function batchSummaryText(bundle: ReturnType<typeof bundleComponents>) {
  const lines: string[] = [];
  lines.push(`Bundled ${bundle.components.length} component(s) into ${bundle.files.length} deduplicated file(s): ${bundle.components.map((c) => c.slug).join(', ')}.`);
  if (bundle.missing.length) lines.push(`Not found: ${bundle.missing.join(', ')}.`);
  if (bundle.setupSteps.length) {
    lines.push('', 'Setup steps:', ...bundle.setupSteps.map((s, i) => `${i + 1}. ${s}`));
  }
  lines.push('', 'Imports:', ...bundle.components.map((c) => `- ${c.import}`));
  lines.push('', 'Files:', ...bundle.files.map((f) => `- ${f.path}`));
  if (bundle.fonts.length) {
    lines.push('', 'Fonts:', ...bundle.fonts.map((f) => `- ${f.path} <- ${f.url}`));
  }
  lines.push('', 'Full file contents are returned in structuredContent (and JSON below for clients that read text only):', '', JSON.stringify(bundle));
  return lines.join('\n');
}

export function guideText(topic: GuideTopic, origin: string) {
  const g = registry.guides[topic];
  return `# ${g.title}\n\n${g.summary}\n\n${g.body.replaceAll('{origin}', origin)}`;
}

export const guideTopics = Object.keys(registry.guides) as GuideTopic[];
export const names = registry.components.map((c) => c.slug);
export const version = registry.version;
