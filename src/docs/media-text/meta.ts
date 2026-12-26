import type { ComponentDoc } from '../types';

export default {
  "name": "Media text",
  "slug": "media-text",
  "group": "Blocks",
  "summary": "Reversible two-column section pairing an image or video with copy, badges, and action buttons.",
  "examples": [
    {
      "file": "basic",
      "title": "Media on the right",
      "full": true,
      "text": "Pair copy and actions with an image, video, or interactive preview in the media slot."
    },
    {
      "file": "reversed",
      "title": "Reversed full-width band",
      "full": true,
      "text": "Flip mediaPosition to left and set layout to full to alternate visual rhythm down a landing page."
    }
  ],
  "props": [
    { "name": "title", "type": "string", "description": "Section heading." },
    { "name": "description", "type": "string", "description": "Supporting paragraph under the heading." },
    { "name": "eyebrow", "type": "string", "description": "Small uppercase label above the heading." },
    { "name": "badge", "type": "string", "description": "Optional badge shown when eyebrow is not set." },
    { "name": "mediaPosition", "type": "'left' | 'right'", "default": "'right'", "description": "Which side the media slot appears on desktop." },
    { "name": "layout", "type": "'contained' | 'full'", "default": "'contained'", "description": "Contained rounded card or edge-to-edge full-width band." },
    { "name": "tone", "type": "'surface' | 'page' | 'tint' | 'primary'", "default": "'surface'", "description": "Background surface tone (surface for white/elevated, page to match the page canvas, tint, or primary)." }
  ],
  "slots": [
    { "name": "eyebrow", "description": "Custom eyebrow markup above the heading." },
    { "name": "title", "description": "Custom heading markup (overrides title prop)." },
    { "name": "description", "description": "Custom supporting copy (overrides description prop)." },
    { "name": "default", "description": "Optional extra content rendered between the description and actions." },
    { "name": "actions", "description": "Buttons or links below the copy." },
    { "name": "media", "description": "Image, video, SVG, or interactive visual." }
  ],
  "a11y": [
    "Renders a semantic section with an h2 heading.",
    "Keeps DOM reading order copy-first on narrow screens while allowing left or right visual order on desktop."
  ]
} satisfies ComponentDoc;
