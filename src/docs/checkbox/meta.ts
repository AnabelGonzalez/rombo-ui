import type { ComponentDoc } from '../types';

export default {
  "name": "Checkbox",
  "slug": "checkbox",
  "group": "Forms",
  "summary": "Styled native checkbox with animated checkmark.",
  "examples": [
    {
      "file": "basic",
      "title": "States",
      "text": "Checked, unchecked, and disabled checkboxes."
    }
  ],
  "props": [
    { "name": "label", "type": "string", "description": "Visible label beside the checkbox." },
    { "name": "checked", "type": "boolean", "description": "Initial checked state.", "default": "false" },
    { "name": "disabled", "type": "boolean", "description": "Disables interaction.", "default": "false" }
  ],
  "a11y": [
    "Wraps a native checkbox inside a label with a 44px touch target.",
    "With reduced motion enabled, the checkmark appears immediately."
  ]
} satisfies ComponentDoc;
