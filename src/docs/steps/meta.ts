import type { ComponentDoc } from '../types';

export default {
  "name": "Steps",
  "slug": "steps",
  "group": "Navigation",
  "summary": "Numbered progress indicator for onboarding, checkout, or multi-step flows.",
  "examples": [
    { "file": "basic", "title": "Horizontal steps", "full": true, "text": "Pass current (0-based index) to mark completed and active steps. Set direction=\"vertical\" for stacked lists. Horizontal steps also stack when there is not enough room for their labels." }
  ],
  "props": [
    { "name": "items", "type": "(string | { label: string; description?: string })[]", "description": "Steps in order." },
    { "name": "current", "type": "number", "description": "0-based index of the active step.", "default": "0" },
    { "name": "direction", "type": "'horizontal' | 'vertical'", "description": "Row or vertical timeline layout.", "default": "'horizontal'" }
  ],
  "a11y": [
    "Uses an ordered list and marks the active step with aria-current=\"step\"."
  ]
} satisfies ComponentDoc;
