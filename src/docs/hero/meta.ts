import type { ComponentDoc } from '../types';

export default {
  "name": "Hero",
  "slug": "hero",
  "group": "Blocks",
  "summary": "Landing page hero block with eyebrow badge, action buttons, and an optional media slot.",
  "examples": [
    {
      "file": "basic",
      "title": "Centered hero",
      "full": true,
      "text": "Set align=\"center\" for a centered headline, or pass a media slot for a two-column split layout."
    },
    {
      "file": "split",
      "title": "Full-width split hero",
      "full": true,
      "text": "Set layout=\"full\" and tone=\"primary\" with a media slot for an edge-to-edge landing page hero."
    }
  ],
  "props": [
    {
      "name": "title",
      "type": "string",
      "description": "Main hero heading."
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Supporting paragraph under the heading."
    },
    {
      "name": "badge",
      "type": "string",
      "description": "Optional eyebrow badge above the heading."
    },
    {
      "name": "align",
      "type": "'left' | 'center'",
      "description": "Text alignment.",
      "default": "'left'"
    },
    {
      "name": "tone",
      "type": "'page' | 'tint' | 'primary'",
      "description": "Background surface tone.",
      "default": "'page'"
    },
    {
      "name": "layout",
      "type": "'contained' | 'full'",
      "description": "Contained rounded card hero or edge-to-edge full-width hero band.",
      "default": "'contained'"
    }
  ],
  "slots": [
    {
      "name": "eyebrow",
      "description": "Custom eyebrow markup above the heading (overrides badge)."
    },
    {
      "name": "title",
      "description": "Custom heading markup, e.g. mixed styles or italic highlights (overrides title prop)."
    },
    {
      "name": "subtitle",
      "description": "Custom supporting copy markup (overrides subtitle prop)."
    },
    {
      "name": "actions",
      "description": "Primary and secondary buttons."
    },
    {
      "name": "default",
      "description": "Extra content rendered below the action buttons (such as a CLI snippet or trust note)."
    },
    {
      "name": "media",
      "description": "Optional image or visual shown beside the copy."
    }
  ],
  "a11y": [
    "Renders a semantic section with an h1 heading.",
    "Maintains readable contrast across all three tones in light and dark mode."
  ]
} satisfies ComponentDoc;
