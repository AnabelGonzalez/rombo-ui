import type { ComponentDoc } from '../types';

export default {
  "name": "Bar chart card",
  "slug": "bar-chart-card",
  "group": "Display",
  "summary": "Dashboard metric card pairing a rolling number and trend badge with an animated interactive vertical bar chart.",
  "examples": [
    {
      "file": "basic",
      "title": "Bar chart cards",
      "text": "Bars grow upward when the card scrolls into view. Hover or focus any bar to inspect its exact label and value."
    }
  ],
  "props": [
    { "name": "label", "type": "string", "description": "What the metric measures." },
    { "name": "value", "type": "number", "description": "Headline metric value rendered with RollingNumber." },
    { "name": "prefix", "type": "string", "default": "''", "description": "Text before the value, such as $." },
    { "name": "suffix", "type": "string", "default": "''", "description": "Text after the value, such as %." },
    { "name": "trend", "type": "number", "description": "Percentage change shown in a rising or falling trend badge." },
    { "name": "data", "type": "({ label: string; value: number; accent?: boolean } | number)[]", "default": "[]", "description": "Unified dataset array (alias for bars, shared with LineChartCard)." },
    { "name": "bars", "type": "({ label: string; value: number; accent?: boolean } | number)[]", "default": "[]", "description": "Bar values (with optional axis labels and accent highlights). The highest bar is highlighted with --primary automatically." },
    { "name": "labels", "type": "string[]", "default": "[]", "description": "Optional x-axis labels (useful when passing numeric bars or overriding bar labels)." },
    { "name": "compact", "type": "boolean", "default": "false", "description": "Renders a shorter 56px sparkline-height bar chart." }
  ],
  "a11y": [
    "Each bar is a focusable button with a full accessible label (for example, \"Fri: $1,120\").",
    "Hovering or focusing a bar updates an aria-live polite readout without shifting layout.",
    "Client scripts can call el.setData({ value, trend, data }) to redraw bars and roll the headline number dynamically.",
    "Respects prefers-reduced-motion by rendering bars at full height immediately."
  ]
} satisfies ComponentDoc;
