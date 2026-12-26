import type { ComponentDoc } from '../types';

export default {
  "name": "Dialog",
  "slug": "dialog",
  "group": "Feedback",
  "summary": "Accessible modal dialog for confirmations, forms, or detail views that expands from its trigger.",
  "examples": [
    {
      "file": "basic",
      "title": "Confirm a delete",
      "text": "Any element with data-close closes the dialog and sends its value in a close event."
    }
  ],
  "props": [
    {
      "name": "title",
      "type": "string",
      "description": "Heading of the dialog."
    }
  ],
  "slots": [
    {
      "name": "trigger",
      "description": "The button that opens the dialog."
    },
    {
      "name": "default",
      "description": "The message."
    },
    {
      "name": "actions",
      "description": "Buttons along the bottom. Give each a data-close value."
    },
    {
      "name": "icon",
      "description": "Optional icon beside the title."
    }
  ],
  "events": [
    {
      "name": "close",
      "detail": "string",
      "description": "The data-close value of the button that closed it, or an empty string."
    }
  ],
  "a11y": [
    "Uses the native dialog element, so focus stays inside while it is open.",
    "Focus moves to the dialog when it opens. Tab then reaches the buttons.",
    "Escape closes it, and focus returns to the trigger.",
    "The title labels the dialog.",
    "With reduced motion enabled, it opens and closes without scaling."
  ]
} satisfies ComponentDoc;
