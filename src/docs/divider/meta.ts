import type { ComponentDoc } from '../types';

export default {
  "name": "Divider",
  "slug": "divider",
  "group": "Display",
  "summary": "Horizontal rule with an optional centered label.",
  "examples": [
    { "file": "basic", "title": "Plain and labelled", "full": true, "text": "Omit label for a clean hr, or pass text to center it between rules." }
  ],
  "props": [
    { "name": "label", "type": "string", "description": "Optional centered text label." }
  ],
  "a11y": [
    "Uses a native hr element or role=\"separator\" with aria-label when text is provided."
  ]
} satisfies ComponentDoc;
