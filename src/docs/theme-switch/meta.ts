import type { ComponentDoc } from '../types';

export default {
  "name": "Theme switch",
  "slug": "theme-switch",
  "group": "Actions",
  "summary": "Pick a color theme and light or dark mode with a radial transition from the click point.",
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
      "description": "Themes to offer. Each name must match a data-theme in rombo.css.",
      "default": "['dusk', 'peony', 'pistachio', 'apricot', 'lagoon', 'stone']"
    }
  ],
  "a11y": [
    "Each theme is a button with aria-pressed. Light and dark is a group of two buttons.",
    "The preference is saved in localStorage under the key rombo-theme.",
    "With reduced motion enabled, colors update immediately without the radial transition."
  ]
} satisfies ComponentDoc;
