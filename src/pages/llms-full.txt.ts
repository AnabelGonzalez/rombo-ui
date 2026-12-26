import type { APIRoute } from 'astro';
import { components, toMarkdown, mcpUrl, repo } from '../site/docs';
import guides from '../../registry/guides.json';

export const GET: APIRoute = () => {
  const lines: string[] = [
    '# Rombo UI: Full Documentation',
    '',
    `> Complete plain-text documentation for Rombo UI (${components.length} Astro blocks and components in plain CSS).`,
    ...(repo ? ['', `Repository: ${repo}`] : []),
    ...(mcpUrl ? [`Hosted MCP server: ${mcpUrl}`] : []),
    '',
    '---',
    '',
  ];

  const origin = mcpUrl ? new URL(mcpUrl).origin : 'https://romboui.com';
  for (const g of Object.values(guides)) {
    lines.push(`# ${g.title}`, '', g.summary, '', g.body.replaceAll('{origin}', origin), '', '---', '');
  }

  for (const doc of components) {
    lines.push(toMarkdown(doc).trim(), '', '---', '');
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
