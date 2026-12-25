import type { ComponentDoc } from '../types';

export default {
  "name": "Drawer",
  "slug": "drawer",
  "group": "Feedback",
  "summary": "Slide-over panel built on the native dialog element.",
  "examples": [
    { "file": "basic", "title": "Slide-over panel", "text": "Opens from the right by default, or pass side=\"left\"." }
  ],
  "props": [
    { "name": "title", "type": "string", "description": "Heading shown in the drawer header." },
    { "name": "side", "type": "'right' | 'left'", "description": "Edge the drawer slides in from.", "default": "'right'" }
  ],
  "slots": [
    { "name": "trigger", "description": "Button that opens the drawer." },
    { "name": "default", "description": "Scrollable drawer body." },
    { "name": "actions", "description": "Optional footer buttons with data-close attributes." }
  ],
  "events": [
    { "name": "close", "detail": "string", "description": "Dispatched when closed with the clicked button's data-close value." }
  ],
  "a11y": [
    "Uses the native dialog element so focus stays trapped while open and Escape closes it.",
    "With reduced motion enabled, opens and closes without sliding."
  ]
} satisfies ComponentDoc;
