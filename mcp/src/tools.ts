// Core read-only functions over the bundled Rombo UI registry.
// index.ts registers these as MCP tools.
import registry from '../../registry/registry.json' with { type: 'json' };

type Component = (typeof registry.components)[number];
export type GuideTopic = keyof typeof registry.guides;

const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1);

const allComponents: Component[] = [...registry.components, registry.icon as unknown as Component];

const aliases: Record<string, string> = registry.aliases ?? {};

/** Finds a component by slug, name, or common alias, ignoring case, spaces and dashes. */
export function findComponent(name: string): Component | undefined {
  const key = name.toLowerCase().replace(/[\s_-]+/g, '');
  const resolved = aliases[key];
  if (resolved) {
    return allComponents.find((c) => c.slug === resolved);
  }
  return allComponents.find((c) => c.slug.replace(/-/g, '') === key || c.name.toLowerCase().replace(/\s+/g, '') === key);
}

/** Simple edit-distance helper for "Did you mean" suggestions on misspelled names. */
function editDistance(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return dp[m][n];
}

export function suggestClosest(name: string, limit = 3): string[] {
  const key = name.toLowerCase().replace(/[\s_-]+/g, '');
  if (!key) return [];
  return allComponents
    .map((c) => {
      const slugKey = c.slug.replace(/-/g, '');
      const dist = slugKey.includes(key) || key.includes(slugKey) ? 0.5 : editDistance(key, slugKey);
      return { slug: c.slug, dist };
    })
    .filter((x) => x.dist <= Math.max(3, Math.ceil(key.length * 0.45)))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, limit)
    .map((x) => x.slug);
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
    match: /\b(appointment|booking|calendar|date\s*picker|date\s*input|schedule)\b/i,
    boost: { 'date-picker': 14, 'contact-form': 8, input: 4, select: 3 },
    note: 'Tip: Use `date-picker` for selecting a date, and compose it with `contact-form` (or `input`, `select`, and `button`) for booking or appointment enquiry forms.',
  },
  {
    match: /\b(line\s*chart|sparkline)\b/i,
    boost: { 'line-chart-card': 16, 'bar-chart-card': 6 },
  },
  {
    match: /\b(bar\s*chart|charts?|graphs?|analytics|kpi|metrics?|stat\s*card|dashboard\s*card)\b/i,
    boost: { 'bar-chart-card': 14, 'line-chart-card': 14 },
  },
  {
    match: /\b(layout|utilit\w*|spacing|grid|split|container|typography|prose|margin|padding|css\s*class\w*)\b/i,
    note: 'Guide available: call `get_guide` with `topic: "layout"` for Rombo UI layout, grid, split, media, typography, and spacing classes (`.r-container`, `.r-section`, `.r-split`, `.r-grid`, `.r-stack`, `.r-row`, `.r-media`, `.r-prose`).',
  },
  {
    match: /\b(theme\w*|colour\w*|color\w*|dark\s*mode|palette|tokens?|preset\w*|editorial|technical)\b/i,
    boost: { 'theme-switch': 8 },
    note: 'Guide available: call `get_guide` with `topic: "themes"` for all 6 built-in themes, 3 design presets (`soft`, `editorial`, `technical`), and CSS tokens.',
  },
  {
    match: /\b(icon\w*|svg\s*icon\w*)\b/i,
    boost: { icon: 14 },
    note: 'Guide available: call `get_guide` with `topic: "icons"` for the full list of built-in icon names.',
  },
  {
    match: /\b(saas|landing\s*page|marketing\s*page|home\s*page)\b/i,
    boost: { hero: 8, 'media-text': 8, 'logo-cloud': 7, 'pricing-table': 8, 'feature-grid': 7, navbar: 6, 'cta-banner': 5, 'faq-section': 4, footer: 4 },
    penalize: { breadcrumbs: 10, pagination: 10, toast: 10 },
    note: 'Suggested SaaS landing page composition: `banner` (optional), `navbar`, `hero` (`layout="full"` with an interactive product preview in `slot="media"`), `logo-cloud`, `media-text` (alternating `mediaPosition`), `feature-grid`, `pricing-table` or `comparison-table`, `testimonials-section`, `faq-section`, `cta-banner`, and `footer` (`layout="full"`). Call `get_components` to fetch them in one deduplicated batch.',
  },
  {
    match: /\b(split\s*section|image\s*(and|with)\s*text|media\s*text|alternating\s*feature)\b/i,
    boost: { 'media-text': 12 },
  },
  {
    match: /\b(client\s*logos?|partner\s*logos?|social\s*proof|trusted\s*by|logo\s*cloud|integrations?)\b/i,
    boost: { 'logo-cloud': 12 },
  },
  {
    match: /\b(portfolio|photo\s*grid|image\s*grid|gallery|showcase\s*grid)\b/i,
    boost: { gallery: 12 },
  },
  {
    match: /\b(compare|comparison|feature\s*matrix|vs\b|alternatives?)\b/i,
    boost: { 'comparison-table': 12, 'pricing-table': 4 },
  },
  {
    match: /\b(roadmap|history|milestones?|timeline|changelog)\b/i,
    boost: { timeline: 12 },
  },
  {
    match: /\b(video|demo\s*video|walkthrough|youtube|vimeo|thumbnail)\b/i,
    boost: { 'video-player': 12 },
  },
  {
    match: /\b(announcement|promo\s*bar|top\s*banner|dismissible\s*notice)\b/i,
    boost: { banner: 12, alert: 4 },
  },
  {
    match: /\b(modal|popup|pop\s*up|lightbox|confirm\s*box)\b/i,
    boost: { dialog: 14 },
  },
  {
    match: /\b(sidebar|side\s*panel|slide\s*over|off[- ]?canvas)\b/i,
    boost: { drawer: 14 },
  },
  {
    match: /\b(notifications?|snackbar|status\s*message)\b/i,
    boost: { toast: 12, banner: 8, alert: 6 },
  },
  {
    match: /\b(newsletter|subscribe|sign\s*up\s*form|email\s*capture)\b/i,
    boost: { input: 12, 'cta-banner': 8, 'contact-form': 6 },
  },
  {
    match: /\b(search\s*bar|search\s*box|search\s*input|search\s*field)\b/i,
    boost: { input: 14 },
    penalize: { footer: 8 },
    note: 'Tip: For a search bar, use `<Input icon="search" placeholder="Search..." />` (optionally with `slot="action"` for a submit button).',
  },
  {
    match: /\b(image\s*slider|photo\s*slider|slideshow|slider)\b/i,
    boost: { carousel: 14, gallery: 8 },
  },
  {
    match: /\b(loading\s*spinner|spinner|loader|loading\s*state)\b/i,
    boost: { progress: 12, skeleton: 10, button: 8 },
    note: 'Tip: Rombo UI handles loading states with `Progress` (linear bar), `Skeleton` (placeholder), `Button` (`aria-busy="true"` built-in spinner), or `<Icon name="refresh" motion="spin" loop label="Loading" />`.',
  },
  {
    match: /\b(settings?|preferences?|account\s*page|profile\s*page|configuration)\b/i,
    boost: { tabs: 12, switch: 12, input: 10, select: 10, 'radio-group': 8, card: 8, 'theme-switch': 8, button: 6 },
    penalize: { hero: 10, 'media-text': 10, footer: 8, 'video-player': 10 },
    note: 'Tip: Compose a settings page with `Tabs`, `Card`, `Input`, `Select`, `Switch`, `RadioGroup`, `ThemeSwitch`, and `Button` inside `.r-container`.',
  },
  {
    match: /\b(dashboard|admin|app\s*screen|analytics\s*page|metrics\s*page)\b/i,
    boost: { navbar: 10, 'line-chart-card': 12, 'bar-chart-card': 12, table: 12, tabs: 8, card: 8, badge: 6, drawer: 8, dropdown: 6 },
    penalize: { hero: 10, 'testimonials-section': 8, 'faq-section': 6, footer: 6 },
  },
  {
    match: /\b(button\s*group|segmented|toggle\s*group|view\s*switcher)\b/i,
    boost: { 'button-group': 14 },
  },
  {
    match: /\b(toaster|toast)\b/i,
    boost: { toast: 14 },
  },
  {
    match: /\b(tags?|chips?|pills?|status\s*label)\b/i,
    boost: { badge: 16 },
    penalize: { 'section-header': 8 },
  },
  {
    match: /\b(stepper|wizard|multi[- ]?step|onboarding\s*steps?|progress\s*steps?)\b/i,
    boost: { steps: 16 },
    penalize: { 'rolling-number': 8 },
  },
  {
    match: /\b(popover|pop\s*over|floating\s*panel|flyout)\b/i,
    boost: { tooltip: 14, dropdown: 14, 'date-picker': 10 },
  },
  {
    match: /\b(log\s*in|sign\s*in|sign\s*up|auth\w*|password\s*reset|register)\b/i,
    boost: { input: 14, button: 12, checkbox: 8, card: 8, divider: 6 },
    note: 'Tip: Rombo UI does not ship a dedicated login block. Compose a sign-in or sign-up form with `Card`, `Input` (`type="email"` and `type="password"` with `validate`), `Checkbox`, `Divider`, and `Button`.',
  },
  {
    match: /\b(blog|articles?|post\s*list|news|magazine)\b/i,
    boost: { card: 12, 'section-header': 10, breadcrumbs: 8, pagination: 8, badge: 6, avatar: 6, hero: 6 },
    note: 'Tip: For a blog or editorial site, wrap article body copy in `.r-prose` (call `get_guide("layout")`) and consider `data-preset="editorial"` (EB Garamond display font).',
  },
  {
    match: /\b(restaurant|cafe|bakery|bistro|hospitality|hotel)\b/i,
    boost: { hero: 12, 'media-text': 10, gallery: 10, tabs: 8, 'testimonials-section': 8, 'date-picker': 8, 'contact-form': 8, footer: 6 },
    note: 'Tip: For a restaurant or hospitality site, compose `Navbar`, `Hero`, `MediaText`, `Gallery`, `Tabs` + `Card` (menu sections), `TestimonialsSection`, `DatePicker` + `ContactForm` (bookings), and `Footer`.',
  },
  {
    match: /\b(ratings?|stars?|reviews?)\b/i,
    boost: { 'testimonials-section': 12, icon: 10, badge: 8 },
    note: 'Tip: Use `<Icon name="rating" />` for star icons and `TestimonialsSection` (or `Card`) for customer reviews.',
  },
];

/** Ranks components by query words plus intent rules for common real-world queries. */
export function search(query: string) {
  const q = words(query);
  const activeRules = query.trim() ? intentRules.filter((r) => r.match.test(query)) : [];
  const scored = allComponents.map((c) => {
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
    parts.push(`No Rombo UI component matches "${query}". The components are: ${allComponents.map((c) => c.slug).join(', ')}.`);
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
    ? registry.base.fonts.map((f) => ({
        family: f.family,
        weight: f.weight,
        ...('style' in f && f.style ? { style: f.style } : {}),
        ...('preset' in f && f.preset ? { preset: f.preset } : {}),
        optional: Boolean('optional' in f ? f.optional : 'preset' in f),
        path: f.path,
        url: f.url.replaceAll('{origin}', origin),
      }))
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

export function batchSummaryText(bundle: ReturnType<typeof bundleComponents>, compact = false) {
  const lines: string[] = [];
  lines.push(`Bundled ${bundle.components.length} component(s) into ${bundle.files.length} deduplicated file(s): ${bundle.components.map((c) => c.slug).join(', ')}.`);
  if (bundle.missing.length) lines.push(`Not found: ${bundle.missing.join(', ')}.`);
  if (bundle.setupSteps.length) {
    lines.push('', 'Setup steps:', ...bundle.setupSteps.map((s, i) => `${i + 1}. ${s}`));
  }
  lines.push('', 'Imports:', ...bundle.components.map((c) => `- ${c.import}`));
  lines.push('', 'Files:', ...bundle.files.map((f) => `- ${f.path}`));
  if (bundle.fonts.length) {
    lines.push(
      '',
      'Fonts:',
      ...bundle.fonts.map((f) => `- ${f.path} (${f.family}${f.optional ? `, optional: ${f.preset ?? 'preset'} preset` : ', required'}) <- ${f.url}`),
    );
  }
  if (compact) {
    lines.push('', 'Full file contents are returned in structuredContent. Pass compact: false if your client only reads text content.');
  } else {
    lines.push('', 'Full file contents are returned in structuredContent (and JSON below for clients that read text only):', '', JSON.stringify(bundle));
  }
  return lines.join('\n');
}

export function guideText(topic: GuideTopic, origin: string) {
  const g = registry.guides[topic];
  return `# ${g.title}\n\n${g.summary}\n\n${g.body.replaceAll('{origin}', origin)}`;
}

export const guideTopics = Object.keys(registry.guides) as GuideTopic[];
export const names = allComponents.map((c) => c.slug);
export const version = registry.version;
