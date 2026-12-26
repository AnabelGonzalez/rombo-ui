import type { ComponentDoc } from '../types';

export default {
  "name": "Line chart card",
  "slug": "line-chart-card",
  "group": "Display",
  "summary": "A dashboard number that rolls to its value, with a trend badge and an animated line chart with optional data-point dots.",
  "examples": [
    {
      "file": "basic",
      "title": "Dashboard row",
      "text": "The line draws in when the card scrolls into view. Pass dots to highlight each data point along the line.",
      "code": `---
import LineChartCard from 'rombo/components/LineChartCard.astro';
---
<LineChartCard
  label="Revenue"
  value={4860}
  prefix="$"
  trend={12}
  series={[30, 32, 31, 36, 35, 40, 39, 44, 47]}
  dots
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
      "name": "data",
      "type": "{ label: string; value: number }[]",
      "description": "Unified dataset array (alternative to separate series and labels props). Hovering or focusing any point shows its exact label and value.",
      "default": "[]"
    },
    {
      "name": "series",
      "type": "number[]",
      "description": "Values for the line, oldest first. Needs at least two.",
      "default": "[]"
    },
    {
      "name": "labels",
      "type": "string[]",
      "description": "Optional x-axis labels displayed beneath the line chart.",
      "default": "[]"
    },
    {
      "name": "dots",
      "type": "boolean",
      "description": "Show circular data-point dots along the line.",
      "default": "false"
    },
    {
      "name": "compact",
      "type": "boolean",
      "description": "Renders a shorter 56px sparkline layout without reserved axis-label height.",
      "default": "false"
    }
  ],
  "a11y": [
    "The number is read as a whole value, not digit by digit.",
    "The trend badge has an icon, and screen readers hear up or down.",
    "Data points are keyboard-focusable buttons with aria-live readouts, and client scripts can call el.setData({ value, trend, data }) to update live."
  ]
} satisfies ComponentDoc;
