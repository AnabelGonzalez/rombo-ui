import type { ComponentDoc } from '../types';

export default {
  "name": "Badge",
  "slug": "badge",
  "group": "Display",
  "summary": "A short label or a count. Status badges always carry an icon, so colour is never the only signal.",
  "examples": [
    {
      "file": "variants",
      "title": "Variants",
      "text": "Soft for quiet labels, filled for stronger ones and accent to draw the eye."
    },
    {
      "file": "status",
      "title": "Status",
      "text": "Each status has its own colour and an icon."
    },
    {
      "file": "count",
      "title": "Count",
      "text": "A round badge for numbers, such as unread messages."
    }
  ],
  "props": [
    {
      "name": "variant",
      "type": "'soft' | 'filled' | 'accent' | 'success' | 'warning' | 'danger'",
      "description": "Colour of the badge.",
      "default": "'soft'"
    },
    {
      "name": "count",
      "type": "boolean",
      "description": "Round shape for a number.",
      "default": "false"
    },
    {
      "name": "icon",
      "type": "IconName",
      "description": "Icon before the text. Use one on every status badge."
    }
  ],
  "slots": [
    {
      "name": "default",
      "description": "The text or number."
    }
  ],
  "a11y": [
    "Status badges combine colour with an icon and a clear word.",
    "For a count next to an icon button, put the meaning in the button label, such as \"Messages, 3 unread\"."
  ]
} satisfies ComponentDoc;
