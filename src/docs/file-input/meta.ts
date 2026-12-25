import type { ComponentDoc } from '../types';

export default {
  "name": "File input",
  "slug": "file-input",
  "group": "Forms",
  "summary": "Accessible drag-and-drop file upload zone that displays selected filenames.",
  "examples": [
    { "file": "basic", "title": "Drop zone", "full": true, "text": "Supports click-to-browse and drag-and-drop." }
  ],
  "props": [
    { "name": "label", "type": "string", "description": "Field label.", "default": "'Upload a file'" },
    { "name": "accept", "type": "string", "description": "Allowed file types, such as image/* or .pdf." },
    { "name": "multiple", "type": "boolean", "description": "Allow selecting multiple files.", "default": "false" },
    { "name": "hint", "type": "string", "description": "Empty-state prompt text.", "default": "'Click to browse or drop files here'" }
  ],
  "a11y": [
    "Wraps a real file input so keyboard activation and screen readers work natively."
  ]
} satisfies ComponentDoc;
