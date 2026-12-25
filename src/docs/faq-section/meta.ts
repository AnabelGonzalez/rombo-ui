import type { ComponentDoc } from '../types';

export default {
  "name": "FAQ section",
  "slug": "faq-section",
  "group": "Blocks",
  "summary": "Split or stacked FAQ block pairing a section header and CTA with Accordion.",
  "examples": [
    {
      "file": "basic",
      "title": "Split FAQ",
      "full": true,
      "text": "Places the heading and optional action button beside the accordion on wide screens."
    }
  ],
  "props": [
    {
      "name": "title",
      "type": "string",
      "description": "Section heading.",
      "default": "'Frequently asked questions'"
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Supporting copy under the heading."
    },
    {
      "name": "items",
      "type": "{ q: string; a: string }[]",
      "description": "Questions and answers."
    },
    {
      "name": "layout",
      "type": "'split' | 'stack'",
      "description": "Two-column split or stacked layout.",
      "default": "'split'"
    },
    {
      "name": "open",
      "type": "number",
      "description": "Index of the item that starts open. Use -1 for all closed.",
      "default": "0"
    },
    {
      "name": "multiple",
      "type": "boolean",
      "description": "Allow multiple items to stay open at once.",
      "default": "false"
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
      "name": "action",
      "description": "Optional CTA button rendered under the heading."
    }
  ],
  "a11y": [
    "Inherits full keyboard and ARIA disclosure behavior from Accordion.",
    "With reduced motion enabled, panels open without animating height."
  ]
} satisfies ComponentDoc;
