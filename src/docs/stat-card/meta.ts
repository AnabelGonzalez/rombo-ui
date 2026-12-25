import type { ComponentDoc } from '../types';

export default {
  "name": "Stat card",
  "slug": "stat-card",
  "group": "Display",
  "summary": "A dashboard number that rolls to its value, with a trend badge and a line that draws itself in.",
  "examples": [
    {
      "file": "basic",
      "title": "Dashboard row",
      "text": "The line draws in when the card scrolls into view.",
      "code": `---
import StatCard from 'rombo/components/StatCard.astro';
---
<StatCard
  label="Revenue"
  value={4860}
  prefix="$"
  trend={12}
  series={[30, 32, 31, 36, 35, 40, 39, 44, 47]}
/>`
    }
  ],
  "props": [
    {
      "name": "label",
      "type": "string",
      "description": "What the number measures."
    },
    {
      "name": "value",
      "type": "number",
      "description": "The number to show."
    },
    {
      "name": "prefix",
      "type": "string",
      "description": "Text before the number, such as $.",
      "default": "''"
    },
    {
      "name": "suffix",
      "type": "string",
      "description": "Text after the number, such as %.",
      "default": "''"
    },
    {
      "name": "trend",
      "type": "number",
      "description": "Change in percent. Positive shows a rising badge, negative a falling one."
    },
    {
      "name": "series",
      "type": "number[]",
      "description": "Values for the line, oldest first. Needs at least two.",
      "default": "[]"
    }
  ],
  "a11y": [
    "The number is read as a whole value, not digit by digit.",
    "The trend badge has an icon, and screen readers hear up or down.",
    "The line is decorative and hidden from screen readers."
  ]
} satisfies ComponentDoc;
