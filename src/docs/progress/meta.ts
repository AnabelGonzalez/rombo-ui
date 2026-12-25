import type { ComponentDoc } from '../types';

export default {
  "name": "Progress",
  "slug": "progress",
  "group": "Feedback",
  "summary": "Accessible linear progress bar with optional label and percentage.",
  "examples": [
    { "file": "basic", "title": "Tones", "full": true, "text": "Primary, accent, and success progress bars." }
  ],
  "props": [
    { "name": "value", "type": "number", "description": "Current progress value." },
    { "name": "max", "type": "number", "description": "Maximum value.", "default": "100" },
    { "name": "label", "type": "string", "description": "Visible label and accessible name." },
    { "name": "showValue", "type": "boolean", "description": "Shows the percentage beside the label.", "default": "false" },
    { "name": "tone", "type": "'primary' | 'accent' | 'success'", "description": "Fill color.", "default": "'primary'" }
  ],
  "a11y": [
    "Uses role=\"progressbar\" with aria-valuenow, aria-valuemin, and aria-valuemax."
  ]
} satisfies ComponentDoc;
