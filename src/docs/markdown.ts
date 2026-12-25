// Plain text version of a component's docs. Used by the docs site (Copy for AI and /docs/<name>.md)
// and by scripts/build-registry.mjs, so both always say the same thing.
// No runtime imports here: Node runs this file directly when building the registry.
import type { ComponentDoc } from './types';

/** The component's own file name, such as Button.astro, read from its first example's import. */
export function componentFileOf(doc: ComponentDoc, source: (file: string) => string): string {
  const m = source(doc.examples[0].file).match(/rombo\/components\/(\w+)\.astro/);
  return m ? `${m[1]}.astro` : '';
}

export function toMarkdown(doc: ComponentDoc, source: (file: string) => string): string {
  const file = componentFileOf(doc, source);
  const out = [`# ${doc.name}`, '', doc.summary, '', '## Usage', '', '```astro', `import ${file.replace('.astro', '')} from 'rombo/components/${file}';`, '```', ''];
  for (const e of doc.examples) out.push(`## ${e.title}`, '', e.text, '', '```astro', (e.code ?? source(e.file)).trim(), '```', '');
  out.push('## Props', '', '| Prop | Type | Default | Description |', '| --- | --- | --- | --- |');
  for (const p of doc.props) out.push(`| ${p.name} | \`${p.type.replace(/\|/g, '\\|')}\` | ${p.default ? '`' + p.default + '`' : ''} | ${p.description} |`);
  if (doc.slots?.length) { out.push('', '## Slots', ''); for (const s of doc.slots) out.push(`- ${s.name}: ${s.description}`); }
  if (doc.events?.length) { out.push('', '## Events', ''); for (const e of doc.events) out.push(`- ${e.name} (detail: ${e.detail}): ${e.description}`); }
  out.push('', '## Accessibility and motion', '', ...doc.a11y.map((a) => `- ${a}`), '');
  return out.join('\n');
}
