import type { ComponentDoc } from '../types';

export default {
  "name": "Tooltip",
  "slug": "tooltip",
  "group": "Display",
  "summary": "Lightweight hover and focus hint positioned above or below its trigger.",
  "examples": [
    { "file": "basic", "title": "Top and bottom", "text": "Wrap any focusable trigger such as a Button. Long text wraps, and the tooltip shifts to stay inside the screen." }
  ],
  "props": [
    { "name": "text", "type": "string", "description": "Tooltip text." },
    { "name": "side", "type": "'top' | 'bottom'", "description": "Placement relative to the trigger.", "default": "'top'" }
  ],
  "slots": [{ "name": "default", "description": "The trigger element." }],
  "a11y": [
    "Appears on both hover and keyboard focus-within.",
    "Links the trigger to the tooltip with aria-describedby and role=\"tooltip\"."
  ]
} satisfies ComponentDoc;
