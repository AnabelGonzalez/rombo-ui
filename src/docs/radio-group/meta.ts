import type { ComponentDoc } from '../types';

export default {
  "name": "Radio group",
  "slug": "radio-group",
  "group": "Forms",
  "summary": "Accessible fieldset of styled native radio buttons.",
  "examples": [
    { "file": "basic", "title": "Vertical group", "text": "Pass direction=\"horizontal\" to lay options out in a row." }
  ],
  "props": [
    { "name": "legend", "type": "string", "description": "Group heading rendered as a fieldset legend." },
    { "name": "name", "type": "string", "description": "Shared form field name for all radios." },
    { "name": "options", "type": "(string | { label: string; value: string; disabled?: boolean })[]", "description": "Radio options." },
    { "name": "value", "type": "string", "description": "Initially selected value." },
    { "name": "direction", "type": "'vertical' | 'horizontal'", "description": "Stack or row layout.", "default": "'vertical'" },
    { "name": "required", "type": "boolean", "description": "Requires a selection before form submission.", "default": "false" },
    { "name": "hint", "type": "string", "description": "Optional helper text below the options." },
    { "name": "error", "type": "string", "description": "Error message; sets aria-invalid=\"true\"." }
  ],
  "a11y": [
    "Groups native radio inputs inside a semantic fieldset and legend.",
    "Arrow keys move selection within the group."
  ]
} satisfies ComponentDoc;
