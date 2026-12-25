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
    { "name": "min", "type": "number", "description": "Minimum value.", "default": "0" },
    { "name": "max", "type": "number", "description": "Maximum value.", "default": "100" },
    { "name": "step", "type": "number", "description": "Increment step.", "default": "1" },
    { "name": "value", "type": "number", "description": "Starting value.", "default": "50" },
    { "name": "prefix", "type": "string", "description": "Text before the readout, such as $.", "default": "''" },
    { "name": "suffix", "type": "string", "description": "Text after the readout, such as %.", "default": "''" }
  ],
  "a11y": [
    "Uses a native range input paired with an output element."
  ]
} satisfies ComponentDoc;
