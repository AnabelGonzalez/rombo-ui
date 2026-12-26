import type { ComponentDoc } from '../types';

export default {
  "name": "Logo cloud",
  "slug": "logo-cloud",
  "group": "Blocks",
  "summary": "Responsive grid of client, partner, or integration logos for social proof.",
  "examples": [
    {
      "file": "basic",
      "title": "Partner strip",
      "full": true,
      "text": "Pass image URLs via src, plain wordmarks via name, or custom SVG logos in the default slot."
    }
  ],
  "props": [
    { "name": "title", "type": "string", "description": "Optional uppercase heading above the logos." },
    { "name": "items", "type": "{ name: string; src?: string; href?: string }[]", "default": "[]", "description": "List of logos or wordmarks to display." },
    { "name": "tone", "type": "'page' | 'surface' | 'tint'", "default": "'surface'", "description": "Background surface style." },
    { "name": "bordered", "type": "boolean", "default": "true", "description": "Shows the 1px border on surface strips. Set to false to remove it." },
    { "name": "columns", "type": "3 | 4 | 5 | 6", "default": "5", "description": "Number of columns on wide containers." }
  ],
  "slots": [
    { "name": "default", "description": "Optional custom SVG or markup logos appended to the grid." }
  ],
  "a11y": [
    "Uses role=\"list\" and role=\"listitem\" so screen readers announce the logo group cleanly.",
    "Each linked logo receives an accessible aria-label from its name."
  ]
} satisfies ComponentDoc;
