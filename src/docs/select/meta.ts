import type { ComponentDoc } from '../types';

export default {
  "name": "Select",
  "slug": "select",
  "group": "Forms",
  "summary": "Styled native select dropdown with label, hint, and error state.",
  "examples": [
    {
      "file": "basic",
      "title": "Basic select",
      "full": true,
      "text": "Pass an array of strings or { label, value } objects."
    }
  ],
  "props": [
    { "name": "label", "type": "string", "description": "Visible label linked to the select." },
    { "name": "options", "type": "(string | { label: string; value: string; disabled?: boolean })[]", "description": "Options to display." },
    { "name": "value", "type": "string", "description": "Initially selected value." },
    { "name": "hint", "type": "string", "description": "Helper text under the field." },
    { "name": "error", "type": "string", "description": "Error message; sets aria-invalid=\"true\"." }
  ],
  "a11y": [
    "Uses a native select element for full keyboard and mobile picker support."
  ]
} satisfies ComponentDoc;
