import type { ComponentDoc } from '../types';

export default {
  "name": "Gallery",
  "slug": "gallery",
  "group": "Display",
  "summary": "Responsive image grid with uniform aspect ratios, subtle hover zoom, and optional captions.",
  "examples": [
    {
      "file": "basic",
      "title": "Three-column gallery",
      "full": true,
      "text": "Set columns and ratio to keep portfolio, product, or photography grids evenly aligned."
    }
  ],
  "props": [
    { "name": "items", "type": "{ src: string; alt: string; caption?: string; href?: string }[]", "default": "[]", "description": "Images to display in the grid." },
    { "name": "columns", "type": "2 | 3 | 4", "default": "3", "description": "Column count on wide containers." },
    { "name": "tabletColumns", "type": "1 | 2 | 3", "default": "2", "description": "Column count at 720px and below." },
    { "name": "mobileColumns", "type": "1 | 2", "default": "1", "description": "Column count at 480px and below." },
    { "name": "ratio", "type": "'4-3' | '4-5' | 'square' | '16-9'", "default": "'4-3'", "description": "Aspect ratio applied to every frame." }
  ],
  "slots": [
    { "name": "default", "description": "Optional custom figure items appended to the grid." }
  ],
  "a11y": [
    "Wraps each image and caption in semantic figure and figcaption elements.",
    "Disables hover zoom when prefers-reduced-motion is enabled."
  ]
} satisfies ComponentDoc;
