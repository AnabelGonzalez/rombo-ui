import type { ComponentDoc } from '../types';

export default {
  "name": "Empty state",
  "slug": "empty-state",
  "group": "Feedback",
  "summary": "Centered placeholder for empty lists, tables, or search results.",
  "examples": [
    { "file": "basic", "title": "Empty list card", "full": true, "text": "Pair an icon, short explanation, and an optional action button." }
  ],
  "props": [
    { "name": "title", "type": "string", "description": "Heading explaining the empty state." },
    { "name": "description", "type": "string", "description": "Helpful next-step copy." },
    { "name": "icon", "type": "IconName", "description": "Icon shown above the heading.", "default": "'folder'" }
  ],
  "slots": [{ "name": "action", "description": "Optional CTA button(s)." }],
  "a11y": ["Icon is decorative and hidden from screen readers; heading and action carry the meaning."]
} satisfies ComponentDoc;
