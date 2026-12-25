import type { ComponentDoc } from '../types';

export default {
  "name": "Input",
  "slug": "input",
  "group": "Forms",
  "summary": "Accessible text input, textarea, and unified input groups with icons, inline action buttons, and custom inline HTML5 validation.",
  "examples": [
    {
      "file": "basic",
      "title": "Text, textarea, and error",
      "full": true,
      "text": "Pass type=\"textarea\" for multi-line fields, and error to show static validation feedback."
    },
    {
      "file": "group",
      "title": "Input groups with icons and actions",
      "full": true,
      "text": "Combine a leading icon and the action slot into one unified control with a single :focus-within ring."
    },
    {
      "file": "validation",
      "title": "Inline HTML5 validation",
      "full": true,
      "text": "Add validate to replace native browser validation tooltips with styled inline Rombo error messages while keeping HTML constraints and accessibility."
    }
  ],
  "props": [
    { "name": "label", "type": "string", "description": "Visible label linked to the input." },
    { "name": "type", "type": "'text' | 'email' | 'password' | 'search' | 'url' | 'number' | 'tel' | 'textarea'", "description": "Input type.", "default": "'text'" },
    { "name": "name", "type": "string", "description": "Form field name." },
    { "name": "placeholder", "type": "string", "description": "Placeholder text." },
    { "name": "icon", "type": "IconName", "description": "Optional leading icon inside an input group." },
    { "name": "hint", "type": "string", "description": "Helper text shown under the field." },
    { "name": "error", "type": "string", "description": "Static error message; also sets aria-invalid=\"true\"." },
    { "name": "validate", "type": "boolean", "description": "Replaces native browser validation tooltips with inline Rombo error messages on invalid submit.", "default": "false" },
    { "name": "errorMessage", "type": "string", "description": "Custom message used when validate catches an invalid field (defaults to the browser's validationMessage)." }
  ],
  "slots": [
    { "name": "action", "description": "Optional inline button (such as Search, Add, or Subscribe) unified inside the input group." }
  ],
  "a11y": [
    "Links label, hint, and error text automatically via id and aria-describedby.",
    "Sets aria-invalid=\"true\" and announces inline errors via role=\"alert\".",
    "Applies focus styling to the entire input group using :focus-within with no overlapping outlines."
  ]
} satisfies ComponentDoc;
