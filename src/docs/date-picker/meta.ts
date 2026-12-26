import type { ComponentDoc } from '../types';

export default {
  "name": "Date picker",
  "slug": "date-picker",
  "group": "Forms",
  "summary": "Accessible calendar date picker with keyboard navigation, min/max bounds, and native FormData support.",
  "examples": [
    {
      "file": "basic",
      "title": "Date field with calendar popover",
      "text": "Click the field or press Enter to open the calendar. Use arrow keys to move between days and Escape to close."
    }
  ],
  "props": [
    { "name": "label", "type": "string", "description": "Visible label above the field." },
    { "name": "name", "type": "string", "description": "Form field name submitted as ISO YYYY-MM-DD." },
    { "name": "value", "type": "string", "default": "''", "description": "Initial selected date in ISO YYYY-MM-DD format." },
    { "name": "min", "type": "string", "default": "''", "description": "Earliest selectable date (YYYY-MM-DD or 'today' to block past dates)." },
    { "name": "max", "type": "string", "default": "''", "description": "Latest selectable date (YYYY-MM-DD or 'today' to block future dates)." },
    { "name": "placeholder", "type": "string", "default": "'Select a date'", "description": "Text shown when no date is selected." },
    { "name": "hint", "type": "string", "description": "Helper text under the field." },
    { "name": "error", "type": "string", "description": "Inline validation error message." },
    { "name": "required", "type": "boolean", "default": "false", "description": "Marks the field as required." },
    { "name": "disabled", "type": "boolean", "default": "false", "description": "Disables the field." },
    { "name": "id", "type": "string", "description": "Custom HTML id for the date picker trigger button (auto-generated if omitted)." }
  ],
  "events": [
    { "name": "change", "detail": "{ value: string; date: Date | null }", "description": "Fired when a date is selected or cleared." }
  ],
  "a11y": [
    "Calendar popover uses role=\"dialog\" with a live-announced month heading and full weekday/date labels on every day button.",
    "Supports ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Enter, and Escape keyboard navigation.",
    "Auto-flips alignment near the right edge of the viewport and respects prefers-reduced-motion."
  ]
} satisfies ComponentDoc;
