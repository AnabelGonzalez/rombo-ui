import type { ComponentDoc } from '../types';

export default {
  "name": "Contact form",
  "slug": "contact-form",
  "group": "Blocks",
  "summary": "Styled contact form with validation, Rombo input styles, and button submit feedback.",
  "examples": [
    {
      "file": "basic",
      "title": "Contact card",
      "text": "Pass an action URL for standard form submission, or listen for the submit-form event on the client."
    }
  ],
  "props": [
    {
      "name": "title",
      "type": "string",
      "description": "Form heading.",
      "default": "'Get in touch'"
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Short line under the heading."
    },
    {
      "name": "subjects",
      "type": "string[]",
      "description": "Optional topic dropdown options.",
      "default": "[]"
    },
    {
      "name": "submitLabel",
      "type": "string",
      "description": "Submit button text.",
      "default": "'Send message'"
    },
    {
      "name": "doneLabel",
      "type": "string",
      "description": "Success label shown on the button after submit.",
      "default": "'Sent'"
    },
    {
      "name": "action",
      "type": "string",
      "description": "Optional form action URL. When omitted, submits client-side and dispatches submit-form."
    },
    {
      "name": "method",
      "type": "'get' | 'post'",
      "description": "HTTP method when action is set.",
      "default": "'post'"
    }
  ],
  "slots": [
    {
      "name": "title",
      "description": "Custom form heading markup (overrides title prop)."
    },
    {
      "name": "subtitle",
      "description": "Custom supporting copy markup (overrides subtitle prop)."
    }
  ],
  "events": [
    {
      "name": "submit-form",
      "detail": "Record<string, FormDataEntryValue>",
      "description": "Dispatched with form values when submitted client-side (no action prop)."
    }
  ],
  "a11y": [
    "Every input has an explicit label linked by id.",
    "Invalid fields set aria-invalid=\"true\" and move focus to the first error."
  ]
} satisfies ComponentDoc;
