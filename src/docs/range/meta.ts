import type { ComponentDoc } from '../types';

export default {
  "name": "Range",
  "slug": "range",
  "group": "Forms",
  "summary": "Styled native range slider with live value readout and filled track.",
  "examples": [
    { "file": "basic", "title": "Sliders with prefix and suffix", "full": true, "text": "Drag or use arrow keys to update the live output." }
  ],
  "props": [
    { "name": "label", "type": "string", "description": "Visible label linked to the slider." },
    { "name": "name", "type": "string", "description": "Form field name." },
    { "name": "min", "type": "number", "description": "Minimum value.", "default": "0" },
    { "name": "max", "type": "number", "description": "Maximum value.", "default": "100" },
    { "name": "step", "type": "number", "description": "Increment step.", "default": "1" },
    { "name": "value", "type": "number", "description": "Starting value.", "default": "50" },
    { "name": "prefix", "type": "string", "description": "Text before the readout, such as $.", "default": "''" },
    { "name": "suffix", "type": "string", "description": "Text after the readout, such as %.", "default": "''" },
    { "name": "showValue", "type": "boolean", "description": "Displays the live numeric value beside the label.", "default": "true" },
    { "name": "disabled", "type": "boolean", "description": "Disables interaction.", "default": "false" },
    { "name": "hint", "type": "string", "description": "Optional helper text under the slider." },
    { "name": "error", "type": "string", "description": "Error message; sets aria-invalid=\"true\"." },
    { "name": "id", "type": "string", "description": "Custom HTML id for the range input (auto-generated if omitted)." }
  ],
  "a11y": [
    "Uses a native range input paired with an output element."
  ]
} satisfies ComponentDoc;
