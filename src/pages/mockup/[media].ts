import {readFileSync} from 'node:fs';
import type {APIRoute} from 'astro';
export function getStaticPaths(){
  return ['lake0.webp','lake1.webp','lake2.webp','lake3.webp','lake4.webp','wave.webp','phase.webm'].map(media=>({params:{media}}));
}
export const GET:APIRoute=({params})=>new Response(readFileSync('examples/mcp-lab/public/'+params.media),{
 headers:{'Content-Type':params.media!.endsWith('webm')?'video/webm':'image/webp'}
});
