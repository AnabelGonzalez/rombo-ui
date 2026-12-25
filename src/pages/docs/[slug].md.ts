// Plain text copy of each component page, at /docs/<slug>.md, for AI assistants.
import type { APIRoute } from 'astro';
import { components, toMarkdown } from '../../site/docs';

export function getStaticPaths() {
  return components.map((doc) => ({ params: { slug: doc.slug }, props: { doc } }));
}
export const GET: APIRoute = ({ props }) =>
  new Response(toMarkdown(props.doc), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
