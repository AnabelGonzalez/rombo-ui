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
    { "name": "name", "type": "string", "description": "Form field name." },
    { "name": "value", "type": "string", "description": "Submitted value when checked." },
    { "name": "checked", "type": "boolean", "description": "Initial checked state.", "default": "false" },
    { "name": "required", "type": "boolean", "description": "Marks the checkbox as required.", "default": "false" },
    { "name": "disabled", "type": "boolean", "description": "Disables interaction.", "default": "false" },
    { "name": "hint", "type": "string", "description": "Optional helper text below the checkbox." },
    { "name": "error", "type": "string", "description": "Error message; sets aria-invalid=\"true\"." },
    { "name": "id", "type": "string", "description": "Custom HTML id for the checkbox input." }
  ],
  "a11y": [
    "Wraps a native checkbox inside a label with a 44px touch target.",
    "With reduced motion enabled, the checkmark appears immediately."
  ]
} satisfies ComponentDoc;
