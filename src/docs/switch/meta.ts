import type { ComponentDoc } from '../types';

export default {
  "name": "Switch",
  "slug": "switch",
  "group": "Forms",
  "summary": "Animated toggle switch built on a native checkbox with role=\"switch\".",
  "examples": [
    {
      "file": "basic",
      "title": "Toggle switches",
      "text": "On, off, and disabled states."
    }
  ],
  "props": [
    { "name": "label", "type": "string", "description": "Visible label beside the switch." },
    { "name": "checked", "type": "boolean", "description": "Initial on/off state.", "default": "false" },
    { "name": "disabled", "type": "boolean", "description": "Disables interaction.", "default": "false" }
  ],
  "a11y": [
    "Uses a native checkbox with role=\"switch\" and a 44px touch target.",
    "With reduced motion enabled, the thumb toggles without sliding."
  ]
} satisfies ComponentDoc;
