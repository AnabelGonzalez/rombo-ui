import type { ComponentDoc } from '../types';

export default {
  "name": "Hero",
  "slug": "hero",
  "group": "Blocks",
  "summary": "Landing page hero block with action buttons, optional media slot, and optional eyebrow.",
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
      "name": "eyebrow",
      "type": "string",
      "description": "Optional plain-text eyebrow line above the heading."
    },
    {
      "name": "align",
      "type": "'left' | 'center'",
      "description": "Text alignment.",
      "default": "'left'"
    },
    {
      "name": "tone",
      "type": "'surface' | 'page' | 'tint' | 'primary'",
      "description": "Background surface tone (surface for white/elevated, page to match the page canvas, tint, or primary).",
      "default": "'surface'"
    },
    {
      "name": "layout",
      "type": "'contained' | 'full'",
      "description": "Contained rounded card hero or edge-to-edge full-width hero band.",
      "default": "'contained'"
    },
    {
      "name": "proportion",
      "type": "'balanced' | 'wide-copy' | 'wide-media'",
      "description": "Column proportion when a media slot is provided.",
      "default": "'balanced'"
    },
    {
      "name": "mediaPosition",
      "type": "'right' | 'left'",
      "description": "Places the media slot to the right or left of the copy on desktop.",
      "default": "'right'"
    },
    {
      "name": "mediaBleed",
      "type": "boolean",
      "description": "Stretches the media slot edge-to-edge without corner radius (best with layout=\"full\").",
      "default": "false"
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
      "description": "Custom eyebrow markup above the heading (overrides eyebrow prop)."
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
