import type { ComponentDoc } from '../types';

export default {
  "name": "Theme switch",
  "slug": "theme-switch",
  "group": "Actions",
  "summary": "Theme and colour-mode selector for switching between built-in palettes and light or dark mode.",
  "examples": [
    {
      "file": "basic",
      "title": "All themes",
      "full": true,
      "text": "Shows the six built-in themes (including neutral stone) and a light or dark choice."
    },
    {
      "file": "some",
      "title": "Selected themes",
      "text": "Pass the names of the themes you want to offer."
    }
  ],
  "props": [
    {
      "name": "themes",
      "type": "string[]",
      "description": "Themes to offer. Accepts built-in theme names (dusk, peony, pistachio, apricot, lagoon, stone) or any custom [data-theme=...] rule defined in your CSS.",
      "default": "['dusk', 'peony', 'pistachio', 'apricot', 'lagoon', 'stone']"
    }
  ],
  "a11y": [
    "Each theme is a button with aria-pressed. Light and dark is a group of two buttons.",
    "The preference is saved in localStorage under the key rombo-theme.",
    "With reduced motion enabled, colors update immediately without the radial transition."
  ]
} satisfies ComponentDoc;
