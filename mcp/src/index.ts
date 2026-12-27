// Rombo UI MCP server: a Cloudflare Worker with five read-only tools.
// It answers at /mcp, keeps nothing between requests and needs no keys or database.
// Self-hosted font files in ./assets/fonts (copied from ../public/fonts by npm run registry) are served as static assets.
import { McpServer, createMcpHandler } from '@modelcontextprotocol/server';
import { z } from 'zod';
import {
  batchSummaryText,
  bundleComponents,
  docsText,
  filesText,
  findComponent,
  guideText,
  listText,
  names,
  search,
  suggestClosest,
  version,
} from './tools';

const readOnly = { readOnlyHint: true, openWorldHint: false } as const;
const notFound = (name: string) => {
  const suggestions = suggestClosest(name);
  const hint = suggestions.length
    ? ` Did you mean: ${suggestions.join(', ')}?`
    : ` Try one of: ${names.join(', ')}.`;
  return {
    isError: true,
    content: [{ type: 'text' as const, text: `There is no Rombo UI component called "${name}".${hint}` }],
  };
};

const serverInstructions = [
  'Rombo UI is a plain-CSS Astro component library (no React, no Tailwind) with 54 components and blocks (including Icon).',
  'Recommended workflow:',
  '1. Call search_components (empty query lists all components, or pass a page/UI goal such as "settings page" or "SaaS landing page").',
  '2. Call get_guide("setup"), get_guide("layout"), get_guide("themes"), or get_guide("icons") before writing custom CSS.',
  '3. Call get_components with include_setup: true on the first install to fetch deduplicated .astro files, rombo.css, font URLs, and setup steps in one batch.',
].join('\n');

// A fresh server for each request. The tools only read the registry bundled into the Worker.
// `origin` is this server's own address, used for the font download links.
function createServer(origin: string) {
  const server = new McpServer({ name: 'rombo-ui', version }, { instructions: serverInstructions });

  server.registerTool('search_components', {
    title: 'Search Rombo UI components',
    description: 'Find Rombo UI components by name or intent (such as "mobile navigation", "quote request", "layout utilities", or "SaaS landing page"). Leave the query empty to list all components.',
    inputSchema: z.object({ query: z.string().max(200).default('').describe('Words describing the component or page goal. Empty lists all.') }),
    annotations: readOnly,
  }, async ({ query }) => ({ content: [{ type: 'text', text: listText(search(query), query) }] }));

  server.registerTool('get_component_docs', {
    title: 'Read a component\'s docs',
    description: 'Get the docs for one Rombo UI component: usage, examples with code, props, slots, events, example dependencies, and accessibility notes.',
    inputSchema: z.object({ name: z.string().min(1).max(80).describe('Component slug or name, such as "button" or "Pricing table".') }),
    annotations: readOnly,
  }, async ({ name }) => {
    const c = findComponent(name);
    return c ? { content: [{ type: 'text', text: docsText(c) }] } : notFound(name);
  });

  server.registerTool('get_component_files', {
    title: 'Get a component\'s files',
    description: 'Get every file one Rombo UI component needs, with the path to save each one at. Use include_setup on the first install, and include_example_deps to also bundle companion components used in its documented examples.',
    inputSchema: z.object({
      name: z.string().min(1).max(80).describe('Component slug or name, such as "button" or "Pricing table".'),
      include_setup: z.boolean().default(false).describe('Also return rombo.css, font URLs, and one-time setup steps.'),
      include_example_deps: z.boolean().default(false).describe('Also bundle companion components imported by the documented examples (such as button or input).'),
    }),
    annotations: readOnly,
  }, async ({ name, include_setup, include_example_deps }) => {
    const c = findComponent(name);
    if (!c) return notFound(name);
    const bundle = bundleComponents([c.slug], include_setup, include_example_deps, origin);
    return {
      content: [{ type: 'text', text: filesText(c, include_setup, include_example_deps, origin) }],
      structuredContent: bundle,
    };
  });

  server.registerTool('get_components', {
    title: 'Batch-get multiple components (deduplicated)',
    description: 'Fetch multiple Rombo UI components in a single call. Returns deduplicated source files in both structuredContent and text by default. Pass compact: true if your client reads structuredContent directly and wants a shorter text summary.',
    inputSchema: z.object({
      names: z.array(z.string().min(1).max(80)).min(1).max(100).describe('List of component slugs or names, such as ["navbar", "hero", "pricing-table", "footer"].'),
      include_setup: z.boolean().default(false).describe('Also include rombo.css, font URLs, and one-time setup steps.'),
      include_example_deps: z.boolean().default(false).describe('Also include companion components imported by the documented examples.'),
      compact: z.boolean().default(false).describe('Set to true to omit the JSON file payload from text when your client reads structuredContent directly.'),
    }),
    annotations: readOnly,
  }, async ({ names: requested, include_setup, include_example_deps, compact }) => {
    const bundle = bundleComponents(requested, include_setup, include_example_deps, origin);
    if (!bundle.components.length) return notFound(requested.join(', '));
    return {
      content: [{ type: 'text', text: batchSummaryText(bundle, compact) }],
      structuredContent: bundle,
    };
  });

  server.registerTool('get_guide', {
    title: 'Read a Rombo UI guide',
    description: 'Read a built-in Rombo UI reference guide directly without parsing CSS source files: layout classes, themes & CSS tokens, icon names, or project setup.',
    inputSchema: z.object({
      topic: z.enum(['layout', 'themes', 'icons', 'setup']).describe('Guide topic to read.'),
    }),
    annotations: readOnly,
  }, async ({ topic }) => ({ content: [{ type: 'text', text: guideText(topic, origin) }] }));

  return server;
}

const home = `Rombo UI MCP server

Add this address to your AI assistant as a remote MCP server:
  <origin>/mcp

Tools: search_components, get_component_docs, get_component_files, get_components, get_guide.
Fonts (SIL OFL 1.1):
  Default (soft): <origin>/fonts/onest-latin-400-normal.woff2 (also 500, 600)
  Editorial preset: <origin>/fonts/eb-garamond-latin-400-normal.woff2 (also 400-italic, 500, 600)
  Technical preset: <origin>/fonts/ibm-plex-sans-latin-400-normal.woff2 (also 500, 600)
  Licence: <origin>/fonts/OFL.txt
Free and open source under the MIT licence.`;

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/mcp') return createMcpHandler(() => createServer(url.origin)).fetch(request);
    if (url.pathname === '/' && request.method === 'GET') {
      return new Response(home.replaceAll('<origin>', url.origin), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    return new Response('Not found', { status: 404 });
  },
};
