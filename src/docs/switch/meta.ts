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
    { "name": "name", "type": "string", "description": "Form field name." },
    { "name": "checked", "type": "boolean", "description": "Initial on/off state.", "default": "false" },
    { "name": "required", "type": "boolean", "description": "Marks the switch as required.", "default": "false" },
    { "name": "disabled", "type": "boolean", "description": "Disables interaction.", "default": "false" },
    { "name": "hint", "type": "string", "description": "Optional helper text below the switch." },
    { "name": "error", "type": "string", "description": "Error message; sets aria-invalid=\"true\"." },
    { "name": "id", "type": "string", "description": "Custom HTML id for the switch input." }
  ],
  "a11y": [
    "Uses a native checkbox with role=\"switch\" and a 44px touch target.",
    "With reduced motion enabled, the thumb toggles without sliding."
  ]
} satisfies ComponentDoc;
