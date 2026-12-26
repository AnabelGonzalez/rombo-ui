# Rombo UI MCP server

A Cloudflare Worker that lets AI assistants search Rombo UI, read the docs, fetch layout/theme/icon guides, and get component files. It exposes five read-only tools: `search_components`, `get_component_docs`, `get_component_files`, `get_components`, and `get_guide`.

It needs no database, keys or account for the people who use it. Everything it knows comes from `registry/registry.json`, which is built from `src/docs` and `src/components`.

## How it works

- `src/tools.ts`: search, docs and files as plain functions over the registry.
- `src/index.ts`: turns those functions into MCP tools with the official SDK (`@modelcontextprotocol/server`) and answers at `/mcp`. A new server is made for each request and nothing is kept between requests.
- `wrangler.jsonc` also serves `mcp/assets/` as static files (containing only `fonts/`, copied from `public/fonts/` when `npm run registry` runs). That is how people download the self-hosted fonts from the setup links without exposing unrelated docs site assets. Static files are free on Cloudflare and do not count as Worker requests.
- It speaks both the current protocol (2026-07-28) and the 2025 one, so older assistants work too.
- `test.mjs`: connects the way an assistant does, in both protocol styles, and checks each tool.

## Run it on your computer

Run these in the `mcp` folder.

1. `npm install`. This downloads Wrangler (Cloudflare's tool) and the MCP SDK.
2. `npm run dev`. This rebuilds the registry and starts the server at http://localhost:8787/mcp.
3. In a second terminal, `npm test`. This checks every tool against the running server.

## Put it online

You need a free Cloudflare account. Run these in the `mcp` folder.

1. `npx wrangler login`. This opens your browser so you can sign in to Cloudflare. No key is saved in this folder.
2. `npm run deploy`. This rebuilds the registry and uploads the Worker. It prints the address, such as `https://rombo-ui-mcp.<your-subdomain>.workers.dev`. The first time, Cloudflare may ask you to choose that subdomain.
3. Check it: `MCP_URL=https://rombo-ui-mcp.<your-subdomain>.workers.dev/mcp npm test`.
4. Put the address, ending in `/mcp`, in `mcpUrl` in `src/site/docs.ts`. The MCP page in the docs then shows the setup steps.

## After you change a component

Run `npm run deploy` again. The registry is rebuilt from the components and docs each time, so the server always matches them.

## Notes

- The free Workers plan covers 100,000 requests a day.
- The server only reads data that is public in this repository. It has no sign-in and stores nothing.
