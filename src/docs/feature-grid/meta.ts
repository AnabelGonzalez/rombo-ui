import type { ComponentDoc } from '../types';

export default {
  "name": "Feature grid",
  "slug": "feature-grid",
  "group": "Blocks",
  "summary": "Responsive feature cards with icons, optional badges, and bento wide spans.",
  "examples": [
    {
      "file": "basic",
      "title": "Bento feature grid",
      "full": true,
      "text": "Mark any item with wide: true to span two columns on desktop."
    }
  ],
  "props": [
    {
      "name": "title",
      "type": "string",
      "description": "Optional section heading."
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Optional supporting copy."
    },
    {
      "name": "items",
      "type": "{ title: string; description: string; icon?: IconName; badge?: string; wide?: boolean }[]",
      "description": "Feature cards to render."
    },
    {
      "name": "columns",
      "type": "2 | 3",
      "description": "Number of columns on desktop.",
      "default": "3"
    }
  ],
  "slots": [
    {
      "name": "title",
      "description": "Custom section heading markup (overrides title prop)."
    },
    {
      "name": "subtitle",
      "description": "Custom supporting copy markup (overrides subtitle prop)."
    },
    {
      "name": "default",
      "description": "Custom cards rendered inside the grid alongside or instead of items."
    }
  ],
  "a11y": [
    "Each feature is rendered in a semantic article element."
  ]
} satisfies ComponentDoc;
