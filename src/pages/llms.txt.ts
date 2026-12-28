import type { APIRoute } from 'astro';
import { components, groups, mcpUrl, repo } from '../site/docs';

export const GET: APIRoute = () => {
  const lines: string[] = [
    '# Rombo UI',
    '',
    `> Accessible Astro blocks and components in plain CSS (${components.length} free components). Zero React, zero Tailwind, six colour themes, three design presets, CLI installer, and a native MCP server.`,
    '',
    'For the complete documentation concatenated into a single file, see [/llms-full.txt](/llms-full.txt).',
    '',
    '## Getting started',
    '',
    '- [Introduction](/docs/): Overview of Rombo UI, architecture, and full component catalogue.',
    '- [Install](/docs/install/): CLI setup (`npx rombo-ui init`, `npx rombo-ui add <slug>`), base layout configuration, and manual installation.',
    '- [Themes & presets](/docs/themes/): Six built-in colour themes (`dusk`, `peony`, `pistachio`, `apricot`, `lagoon`, `stone`), light/dark mode, three design presets (`soft`, `editorial`, `technical`), custom themes, and `--radius-btn`.',
    '- [Classes & typography](/docs/spacing/): Typography (`.r-prose`), containers, grids, splits, stacks, alignment helpers, spacing scale, and `.r-scroll-mt` for sticky navbars.',
    '- [Icons](/docs/icons/): Built-in 24px 2px-stroke icon set (`<Icon name="..." />`), hover micro-animations, and media icons (`play`, `pause`, `stop`, `volume`).',
    '- [For AI agents](/docs/agents/): Agent skill (`npx skills add AnabelGonzalez/rombo-ui`), guidelines, `/llms.txt`, `/llms-full.txt`, per-component `.md` endpoints, and JSON registry links.',
    '- [MCP server](/docs/mcp/): Read-only Model Context Protocol server setup and tool reference (`search_components`, `get_component_docs`, `get_component_files`, `get_components`, `get_guide`).',
    '',
    '## Quick reference',
    '',
    '```bash',
    'npx rombo-ui init',
    'npx rombo-ui add hero media-text navbar pricing-table button',
    'npx rombo-ui list',
    '```',
    '',
    '- Import `rombo/styles/rombo.css` once in your base layout, set `data-theme`, `data-mode`, and optional `data-preset` (`soft`, `editorial`, `technical`) on `<html>`, and add `class="r-root r-m-0"` to `<body>`.',
    '- Core CSS tokens: `--primary`, `--accent`, `--page`, `--panel`, `--surface`, `--tint`, `--border`, `--border-strong`, `--ink`, `--ink-muted`, `--container`, `--font-display`, `--radius`, `--radius-btn`, `--radius-control`, `--scroll-offset`.',
    '- Layout utilities: `.r-container`, `.r-section`, `.r-split`, `.r-grid`, `.r-stack`, `.r-row`, `.r-media`, `.r-surface`, `.r-prose`, `.r-text-{left,center,right}`, `.r-justify-{start,center,end,between}`, `.r-scroll-mt`, `.r-p-*`, `.r-mt-*`, `.r-gap-*`.',
    '- MCP server: run `cd mcp && npm install && npm run dev` (default `http://localhost:8787/mcp`). `get_components` returns deduplicated files in both `structuredContent` and text by default (pass `compact: true` to omit JSON from text). Requesting `icon` works across all component tools and the CLI.',
    ...(mcpUrl ? [`- Hosted MCP server: ${mcpUrl}`] : []),
    '',
  ];

  for (const g of groups) {
    if (g.name === 'Getting started') continue;
    lines.push(`## ${g.name}`, '');
    for (const item of g.items) {
      const slug = item.href.replace(/^\/docs\/|\/$/g, '');
      const doc = components.find((c) => c.slug === slug);
      lines.push(`- [${item.title}](/docs/${slug}.md): ${doc?.summary ?? ''}`);
    }
    lines.push('');
  }

  lines.push(
    '## Optional',
    '',
    '- [Full LLM documentation](/llms-full.txt): All guides and component docs concatenated into one file.',
    '- [Registry index](/registry/index.json): Machine-readable list of components and summaries.',
    '- [Registry guides](/registry/guides.json): Structured layout, theme, icon, and setup guides.',
    '- [Full registry](/registry/registry.json): Complete registry including component source files.',
    ...(repo ? [
      `- [Agent skill (SKILL.md)](${repo}/blob/main/skills/rombo-ui/SKILL.md): Installable skill for Claude Code, Cursor, Codex, and Antigravity (\`npx skills add AnabelGonzalez/rombo-ui\`).`,
      `- [GitHub repository](${repo}): Full source code for components, docs, CLI, and MCP server.`,
    ] : []),
    '',
  );

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
