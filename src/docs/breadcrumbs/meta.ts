import type { ComponentDoc } from '../types';

export default {
  "name": "Breadcrumbs",
  "slug": "breadcrumbs",
  "group": "Navigation",
  "summary": "Accessible navigation trail showing the current page hierarchy.",
  "examples": [
    { "file": "basic", "title": "Page trail", "text": "The final item is automatically marked as the current page." }
  ],
  "props": [
    { "name": "items", "type": "{ label: string; href?: string }[]", "description": "Trail items in order." },
    { "name": "label", "type": "string", "description": "Accessible label for the nav landmark.", "default": "'Breadcrumb'" }
  ],
  "a11y": [
    "Uses a labelled nav landmark, ordered list, and aria-current=\"page\" on the last item."
  ]
} satisfies ComponentDoc;
