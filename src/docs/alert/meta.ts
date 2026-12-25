import type { ComponentDoc } from '../types';

export default {
  "name": "Alert",
  "slug": "alert",
  "group": "Feedback",
  "summary": "Inline status callout with an icon, optional title, and body slot.",
  "examples": [
    { "file": "basic", "title": "Variants", "full": true, "text": "Info, success, warning, and danger callouts." }
  ],
  "props": [
    { "name": "variant", "type": "'info' | 'success' | 'warning' | 'danger'", "description": "Visual style and semantic role.", "default": "'info'" },
    { "name": "title", "type": "string", "description": "Optional bold heading." },
    { "name": "icon", "type": "IconName", "description": "Override the default status icon." }
  ],
  "slots": [{ "name": "default", "description": "Alert message content." }],
  "a11y": [
    "Uses role=\"status\" for info/success and role=\"alert\" for warning/danger.",
    "Pairs color with an icon so status is never conveyed by color alone."
  ]
} satisfies ComponentDoc;
