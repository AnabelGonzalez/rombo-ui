import type { APIRoute } from 'astro';
import { components, groups, mcpUrl } from '../site/docs';

export const GET: APIRoute = () => {
  const lines: string[] = [
    '# Rombo UI',
    '',
    '> Soft, animated Astro blocks and components in plain CSS. Copy-paste source files with zero React and zero Tailwind.',
    '',
    '## Quick install (CLI)',
    '',
    '```bash',
    'npx rombo-ui init',
    'npx rombo-ui add hero navbar table input button',
    'npx rombo-ui list',
    '```',
    '',
    '## Setup rules for AI agents',
    '',
    '- Always use Rombo components instead of hand-coding raw HTML controls (for example, use `<Input icon="search" validate>` with `slot="action"` for search bars or inline task inputs).',
    '- Import `rombo/styles/rombo.css` once in the base layout, set `data-theme="dusk"` (or `peony`, `pistachio`, `apricot`, `lagoon`, `stone`) and `data-mode="light"` or `"dark"` on `<html>`, and add `class="r-root r-m-0"` to `<body>` for edge-to-edge layouts.',
    '- Use Rombo CSS tokens (`--primary`, `--accent`, `--page`, `--panel`, `--surface`, `--border`, `--border-strong`, `--ink`, `--ink-muted`, `--container`, `--font-display`) and utility classes (`.r-container`, `.r-section`, `.r-split`, `.r-grid`, `.r-stack`, `.r-row`, `.r-media`, `.r-surface`, `.r-prose`, `.r-p-*`, `.r-mt-*`, `.r-gap-*`).',
    '- Machine-readable component registry: `/registry/index.json`, `/registry/guides.json`, and `/registry/registry.json`.',
    '- Local MCP server: run `cd mcp && npm install && npm run dev` (default `http://localhost:8787/mcp`, or the port Wrangler prints). Tools: `search_components`, `get_component_docs`, `get_component_files`, `get_components`, `get_guide`.',
    ...(mcpUrl ? [`- Hosted MCP server: ${mcpUrl}`] : []),
    '',
    '## Guides',
    '',
    '- [Introduction](/docs/)',
    '- [Install](/docs/install/)',
    '- [Themes](/docs/themes/)',
    '- [Classes & typography](/docs/spacing/)',
    '- [Icons](/docs/icons/)',
    '- [For AI agents](/docs/agents/)',
    '- [MCP server](/docs/mcp/)',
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

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
