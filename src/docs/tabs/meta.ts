import type { ComponentDoc } from '../types';

export default {
  "name": "Tabs",
  "slug": "tabs",
  "group": "Navigation",
  "summary": "Tabbed content switcher with a sliding underline, a scrolling tab row on small screens and keyboard navigation.",
  "examples": [
    {
      "file": "basic",
      "title": "Trip plan",
      "full": true,
      "text": "Give each tab a slot name, then fill those slots with the panels."
    },
    {
      "file": "overflow",
      "title": "Many tabs",
      "full": true,
      "text": "When the tabs do not fit, the row scrolls sideways and fades at the edge. The selected tab always scrolls into view."
    }
  ],
  "props": [
    {
      "name": "items",
      "type": "{ label: string; slot: string }[]",
      "description": "Tabs in order, each with the slot that holds its panel."
    },
    {
      "name": "label",
      "type": "string",
      "description": "Name of the tab list for screen readers."
    },
    {
      "name": "selected",
      "type": "number",
      "description": "Index of the tab that starts open.",
      "default": "0"
    }
  ],
  "slots": [
    {
      "name": "(one per tab)",
      "description": "Each tab panel, named by the slot in its item."
    }
  ],
  "a11y": [
    "Uses the tablist, tab and tabpanel roles.",
    "Arrow keys, Home and End move between tabs.",
    "With reduced motion enabled, panels swap without sliding."
  ]
} satisfies ComponentDoc;
