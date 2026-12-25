import type { ComponentDoc } from '../types';

export default {
  "name": "Section header",
  "slug": "section-header",
  "group": "Blocks",
  "summary": "Consistent section heading pairing an eyebrow, title, description, and optional actions.",
  "examples": [
    {
      "file": "basic",
      "title": "Left-aligned and centered",
      "full": true,
      "text": "Use left alignment with an action button on the right, or set align to center for stacked section introductions."
    }
  ],
  "props": [
    { "name": "eyebrow", "type": "string", "description": "Small uppercase label above the title." },
    { "name": "title", "type": "string", "description": "Section heading text." },
    { "name": "description", "type": "string", "description": "Supporting copy under the heading." },
    { "name": "align", "type": "'left' | 'center'", "default": "'left'", "description": "Alignment of the header block." },
    { "name": "as", "type": "'h1' | 'h2' | 'h3'", "default": "'h2'", "description": "Heading tag to render for proper document outline." }
  ],
  "slots": [
    { "name": "eyebrow", "description": "Custom eyebrow markup (overrides eyebrow prop)." },
    { "name": "title", "description": "Custom heading markup (overrides title prop)." },
    { "name": "description", "description": "Custom description markup (overrides description prop)." },
    { "name": "actions", "description": "Buttons or links placed alongside or below the heading." }
  ],
  "a11y": [
    "Renders a semantic header element with configurable heading level via the as prop.",
    "Uses balanced line wrapping and comfortable 58ch description width for readability."
  ]
} satisfies ComponentDoc;
