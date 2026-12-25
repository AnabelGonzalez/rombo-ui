import type { ComponentDoc } from '../types';

export default {
  "name": "Accordion",
  "slug": "accordion",
  "group": "Navigation",
  "summary": "Expandable panels where each item sits in its own card. Style the toggle as an icon, a round button, or hide it.",
  "examples": [
    {
      "file": "icon",
      "title": "Plain icon",
      "full": true,
      "text": "The default marker is an arrow that turns."
    },
    {
      "file": "button",
      "title": "Round button",
      "full": true,
      "text": "A plus inside a soft round button. It turns into a cross when open."
    },
    {
      "file": "none",
      "title": "No marker",
      "full": true,
      "text": "For short lists where the whole box is clearly clickable."
    }
  ],
  "props": [
    {
      "name": "items",
      "type": "{ q: string; a: string }[]",
      "description": "Questions and answers."
    },
    {
      "name": "marker",
      "type": "'icon' | 'button' | 'none'",
      "description": "How each row is marked.",
      "default": "'icon'"
    },
    {
      "name": "icon",
      "type": "'arrow' | 'plus'",
      "description": "Which icon the marker uses.",
      "default": "'arrow'"
    },
    {
      "name": "open",
      "type": "number",
      "description": "Index of the row that starts open. -1 keeps all closed.",
      "default": "-1"
    },
    {
      "name": "multiple",
      "type": "boolean",
      "description": "Lets more than one row stay open.",
      "default": "false"
    }
  ],
  "a11y": [
    "Each question is a button with aria-expanded and aria-controls.",
    "Closed answers are hidden from screen readers.",
    "With reduced motion enabled, items open without animating height."
  ]
} satisfies ComponentDoc;
