import type { ComponentDoc } from '../types';

export default {
  "name": "Testimonials section",
  "slug": "testimonials-section",
  "group": "Blocks",
  "summary": "Section header paired with styled testimonial quote cards inside a Carousel.",
  "examples": [
    {
      "file": "basic",
      "title": "Quote carousel",
      "full": true,
      "text": "Pass quotes with author names and optional roles."
    }
  ],
  "props": [
    {
      "name": "title",
      "type": "string",
      "description": "Section heading.",
      "default": "'What people say'"
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Supporting copy under the heading."
    },
    {
      "name": "items",
      "type": "{ quote: string; author: string; role?: string }[]",
      "description": "Testimonials to display."
    },
    {
      "name": "perView",
      "type": "1 | 2 | 3",
      "description": "Cards visible at once on wide screens.",
      "default": "2"
    },
    {
      "name": "mobilePerView",
      "type": "1 | 2",
      "description": "Cards visible at once on narrow containers (520px and below).",
      "default": "1"
    },
    {
      "name": "label",
      "type": "string",
      "description": "Accessible aria-label passed to the inner Carousel.",
      "default": "'Testimonials'"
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
    }
  ],
  "a11y": [
    "Inherits keyboard navigation and slide labels from Carousel.",
    "Uses figure, blockquote, and figcaption elements for semantic quotes."
  ]
} satisfies ComponentDoc;
