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
    }
  ],
  "a11y": [
    "Uses native table semantics with scope=\"col\" headers.",
    "Sortable headers use real buttons and update aria-sort.",
    "Scrolls horizontally on narrow screens without clipping data."
  ]
} satisfies ComponentDoc;
