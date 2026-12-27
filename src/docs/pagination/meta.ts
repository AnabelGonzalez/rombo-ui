import type { ComponentDoc } from '../types';

export default {
  "name": "Pagination",
  "slug": "pagination",
  "group": "Navigation",
  "summary": "Accessible page navigation with previous, numbered pages, and next links.",
  "examples": [
    { "file": "basic", "title": "Numbered pages", "text": "Set current, total, and baseUrl to generate page links. On small screens Previous and Next become arrows and long lists show fewer numbers." }
  ],
  "props": [
    { "name": "current", "type": "number", "description": "Active 1-based page number." },
    { "name": "total", "type": "number", "description": "Total number of pages." },
    { "name": "baseUrl", "type": "string", "description": "Prefix before each page number.", "default": "'?page='" },
    { "name": "label", "type": "string", "description": "Accessible aria-label for the pagination nav landmark.", "default": "'Pagination'" }
  ],
  "a11y": [
    "Uses a labelled nav landmark and marks the active page with aria-current=\"page\".",
    "Disables Previous on page 1 and Next on the last page with aria-disabled=\"true\"."
  ]
} satisfies ComponentDoc;
