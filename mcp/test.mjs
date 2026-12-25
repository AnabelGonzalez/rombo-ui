// Checks a running server the way AI assistants talk to it, in both the 2025 and the 2026 protocol styles.
// Start the server first with `npm run dev`, then run `npm test` in a second terminal.
// To check the deployed server: MCP_URL=https://rombo-ui-mcp.you.workers.dev/mcp npm test
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';

const url = new URL(process.env.MCP_URL ?? 'http://localhost:8787/mcp');
let failed = 0;
const check = (ok, label) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`); if (!ok) failed++; };
const text = (r) => r.content.map((c) => c.text).join('');

for (const era of ['legacy', 'auto']) {
  const client = new Client({ name: 'rombo-test', version: '1.0.0' }, { versionNegotiation: { mode: era } });
  await client.connect(new StreamableHTTPClientTransport(url));
  console.log(`\n${era === 'legacy' ? '2025 style' : '2026 style'}`);

  const { tools } = await client.listTools();
  check(
    tools.map((t) => t.name).sort().join() === 'get_component_docs,get_component_files,get_components,get_guide,search_components',
    'lists all five tools',
  );

  const all = text(await client.callTool({ name: 'search_components', arguments: { query: '' } }));
  check(all.split('\n').length === 42, 'an empty search lists all 42 components and blocks');

  const price = text(await client.callTool({ name: 'search_components', arguments: { query: 'monthly annual pricing' } }));
  check(price.includes('- Pricing table') && price.indexOf('- Pricing table') < 60, 'monthly annual pricing ranks Pricing table first');

  const quote = text(await client.callTool({ name: 'search_components', arguments: { query: 'print shop quote request' } }));
  check(
    quote.includes('- Contact form') &&
      (!quote.includes('- Testimonials section') || quote.indexOf('- Contact form') < quote.indexOf('- Testimonials section')),
    'print shop quote request ranks Contact form above Testimonials',
  );

  const mobileNav = text(await client.callTool({ name: 'search_components', arguments: { query: 'mobile navigation' } }));
  check(mobileNav.startsWith('- Navbar'), 'mobile navigation ranks Navbar first');

  const booking = text(await client.callTool({ name: 'search_components', arguments: { query: 'appointment booking' } }));
  check(booking.includes('does not include a calendar') && booking.includes('- Contact form'), 'appointment booking explains no calendar and suggests Contact form');

  const layout = text(await client.callTool({ name: 'search_components', arguments: { query: 'layout utilities' } }));
  check(layout.includes('get_guide') && layout.includes('layout'), 'layout utilities points to the layout guide');

  const saas = text(await client.callTool({ name: 'search_components', arguments: { query: 'SaaS landing page' } }));
  check(saas.includes('pricing-table') && saas.includes('hero'), 'SaaS landing page suggests a composition with Hero and Pricing table');

  const docs = text(await client.callTool({ name: 'get_component_docs', arguments: { name: 'Rolling number' } }));
  check(docs.startsWith('# Rolling number') && docs.includes('## Props') && docs.includes('Example dependencies'), 'docs by display name include example dependencies');

  const files = text(await client.callTool({ name: 'get_component_files', arguments: { name: 'pricing-table' } }));
  check(files.includes('src/rombo/components/PricingTable.astro') && files.includes('src/rombo/lib/roll.ts') && !files.includes('### src/rombo/styles/rombo.css'), 'files include dependencies, no setup by default');

  const withExDeps = text(await client.callTool({ name: 'get_component_files', arguments: { name: 'hero', include_example_deps: true } }));
  check(withExDeps.includes('src/rombo/components/Hero.astro') && withExDeps.includes('src/rombo/components/Button.astro'), 'include_example_deps bundles Button for Hero');

  const setup = text(await client.callTool({ name: 'get_component_files', arguments: { name: 'button', include_setup: true } }));
  const font = `${url.origin}/fonts/onest-latin-400-normal.woff2`;
  check(setup.includes('src/rombo/styles/rombo.css') && setup.includes(font), 'setup adds the stylesheet, steps and font links');

  const batch = await client.callTool({ name: 'get_components', arguments: { names: ['hero', 'navbar', 'cta-banner', 'button'], include_setup: true } });
  const batchText = text(batch);
  const paths = (batch.structuredContent?.files ?? []).map((f) => f.path);
  check(
    paths.length > 0 && new Set(paths).size === paths.length && paths.includes('src/rombo/styles/rombo.css') && batchText.includes('deduplicated'),
    'get_components returns deduplicated structured files',
  );

  const guide = text(await client.callTool({ name: 'get_guide', arguments: { topic: 'layout' } }));
  check(guide.includes('.r-split') && guide.includes('r-root r-m-0'), 'get_guide returns layout classes and body margin reset');

  const missing = await client.callTool({ name: 'get_component_docs', arguments: { name: 'spaceship' } });
  check(missing.isError === true && text(missing).includes('button'), 'an unknown name returns a helpful error');

  await client.close();
}

const fonts = await Promise.all([400, 500, 600].map((w) => fetch(`${url.origin}/fonts/onest-latin-${w}-normal.woff2`)));
check(fonts.every((r) => r.ok && r.headers.get('content-type')?.includes('font/woff2')), 'the three font files download');

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
