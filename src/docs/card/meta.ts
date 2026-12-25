import type { ComponentDoc } from '../types';

export default {
  "name": "Card",
  "slug": "card",
  "group": "Display",
  "summary": "Reusable surface container with optional media, title, subtitle, and actions slot.",
  "examples": [
    { "file": "basic", "title": "Basic card", "text": "Set interactive for a subtle elevated shadow." }
  ],
  "props": [
    { "name": "title", "type": "string", "description": "Optional card heading." },
    { "name": "subtitle", "type": "string", "description": "Optional line under the heading." },
    { "name": "interactive", "type": "boolean", "description": "Adds a subtle elevated shadow.", "default": "false" },
    { "name": "tone", "type": "'surface' | 'tint' | 'primary'", "description": "Background surface tone.", "default": "'surface'" }
  ],
  "slots": [
    { "name": "media", "description": "Optional full-bleed image or visual at the top." },
    { "name": "default", "description": "Main body content." },
    { "name": "actions", "description": "Footer buttons." }
  ],
  "a11y": [
    "Renders a semantic article element."
  ]
} satisfies ComponentDoc;
