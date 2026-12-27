import type { ComponentDoc } from '../types';

export default {
  "name": "Comparison table",
  "slug": "comparison-table",
  "group": "Blocks",
  "summary": "Side-by-side feature matrix for comparing plans, products, or alternatives with highlighted columns.",
  "examples": [
    {
      "file": "basic",
      "title": "Plan feature matrix",
      "full": true,
      "text": "Pass boolean values for included/excluded icons or strings for counts and custom labels."
    }
  ],
  "props": [
    { "name": "columns", "type": "{ key: string; label: string; badge?: string; featured?: boolean }[]", "description": "Columns to compare across." },
    { "name": "rows", "type": "{ feature: string; note?: string; values: Record<string, boolean | string> }[]", "description": "Feature rows with boolean or text values per column." },
    { "name": "caption", "type": "string", "description": "Optional table caption." },
    { "name": "stickyFirstColumn", "type": "boolean", "default": "true", "description": "Keeps the feature column in view while the plan columns scroll sideways on narrow screens." }
  ],
  "a11y": [
    "Uses semantic th scope=\"col\" and scope=\"row\" headers so screen readers announce each cell in context.",
    "Boolean check and dash icons carry explicit Included and Not included accessible labels.",
    "The table scrolls with the arrow keys when focused, and feature names stay visible while it does."
  ]
} satisfies ComponentDoc;
