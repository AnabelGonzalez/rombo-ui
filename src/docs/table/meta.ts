import type { ComponentDoc } from '../types';

export default {
  "name": "Table",
  "slug": "table",
  "group": "Display",
  "summary": "Responsive data table with optional client-side column sorting and numeric alignment.",
  "examples": [
    {
      "file": "basic",
      "title": "Sortable table",
      "full": true,
      "text": "Click any sortable column header to toggle ascending and descending order."
    },
    {
      "file": "sticky-column",
      "title": "Sticky first column",
      "full": true,
      "text": "Set stickyFirstColumn on wide tables so each row keeps its name while the other columns scroll sideways. Switch the preview to Mobile to try it."
    }
  ],
  "props": [
    {
      "name": "columns",
      "type": "{ key: string; label: string; align?: 'left' | 'right'; sortable?: boolean }[]",
      "description": "Column definitions in display order."
    },
    {
      "name": "rows",
      "type": "Record<string, string | number>[]",
      "description": "Row data keyed by each column's key."
    },
    {
      "name": "caption",
      "type": "string",
      "description": "Optional visible caption for the table."
    },
    {
      "name": "striped",
      "type": "boolean",
      "description": "Adds alternating row shading.",
      "default": "false"
    },
    {
      "name": "stickyFirstColumn",
      "type": "boolean",
      "description": "Keeps the first column in view while the others scroll sideways. Long values wrap so the column takes at most 45% of the width.",
      "default": "false"
    }
  ],
  "a11y": [
    "Uses native table semantics with scope=\"col\" headers.",
    "Sortable headers use real buttons and update aria-sort.",
    "Scrolls horizontally on narrow screens without clipping data."
  ]
} satisfies ComponentDoc;
