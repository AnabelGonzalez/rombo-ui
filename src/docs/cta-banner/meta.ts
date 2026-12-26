import type { ComponentDoc } from '../types';

export default {
  "name": "CTA banner",
  "slug": "cta-banner",
  "group": "Blocks",
  "summary": "Pastel call-to-action banner with heading, copy, and an actions slot.",
  "examples": [
    {
      "file": "basic",
      "title": "Primary banner",
      "full": true,
      "text": "Supports primary, tint, and accent tones, plus split or centered alignment."
    }
  ],
  "props": [
    {
      "name": "title",
      "type": "string",
      "description": "Banner heading."
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Short supporting copy."
    },
    {
      "name": "badge",
      "type": "string",
      "description": "Optional eyebrow badge."
    },
    {
      "name": "tone",
      "type": "'primary' | 'tint' | 'accent'",
      "description": "Background color tone.",
      "default": "'primary'"
    },
    {
      "name": "align",
      "type": "'split' | 'center'",
      "description": "Side-by-side or centered layout.",
      "default": "'split'"
    },
    {
      "name": "layout",
      "type": "'contained' | 'full'",
      "description": "Contained rounded card (default) or edge-to-edge full-width band.",
      "default": "'contained'"
    },
    {
      "name": "stackActions",
      "type": "boolean",
      "description": "Stacks and stretches action buttons to full width on small screens (<= 640px).",
      "default": "false"
    }
  ],
  "slots": [
    {
      "name": "eyebrow",
      "description": "Custom eyebrow markup above the heading (overrides badge)."
    },
    {
      "name": "title",
      "description": "Custom banner heading markup (overrides title prop)."
    },
    {
      "name": "subtitle",
      "description": "Custom supporting copy markup (overrides subtitle prop)."
    },
    {
      "name": "actions",
      "description": "Action buttons or inline form controls."
    }
  ],
  "a11y": [
    "Uses high-contrast text tokens for primary, tint, and accent backgrounds."
  ]
} satisfies ComponentDoc;
