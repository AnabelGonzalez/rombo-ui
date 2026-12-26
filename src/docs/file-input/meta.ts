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
    { "name": "name", "type": "string", "description": "Form field name." },
    { "name": "accept", "type": "string", "description": "Allowed file types, such as image/* or .pdf." },
    { "name": "multiple", "type": "boolean", "description": "Allow selecting multiple files.", "default": "false" },
    { "name": "required", "type": "boolean", "description": "Requires a file before form submission.", "default": "false" },
    { "name": "disabled", "type": "boolean", "description": "Disables file selection and drag-and-drop.", "default": "false" },
    { "name": "hint", "type": "string", "description": "Empty-state prompt text.", "default": "'Click to browse or drop files here'" },
    { "name": "error", "type": "string", "description": "Error message; sets aria-invalid=\"true\"." },
    { "name": "id", "type": "string", "description": "Custom HTML id for the file input (auto-generated if omitted)." }
  ],
  "a11y": [
    "Wraps a real file input so keyboard activation and screen readers work natively."
  ]
} satisfies ComponentDoc;
