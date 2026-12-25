import type { ComponentDoc } from '../types';

export default {
  "name": "Skeleton",
  "slug": "skeleton",
  "group": "Feedback",
  "summary": "Animated shimmer placeholder for loading text, cards, and avatars.",
  "examples": [
    { "file": "basic", "title": "Shapes", "full": true, "text": "Circle, multi-line text, and rectangle placeholders." }
  ],
  "props": [
    { "name": "variant", "type": "'text' | 'rect' | 'circle'", "description": "Placeholder shape.", "default": "'text'" },
    { "name": "lines", "type": "number", "description": "Number of stacked text lines when variant is text.", "default": "1" },
    { "name": "width", "type": "string", "description": "Optional CSS width." },
    { "name": "height", "type": "string", "description": "Optional CSS height." }
  ],
  "a11y": [
    "Marked aria-hidden=\"true\" so screen readers skip decorative placeholders.",
    "With reduced motion enabled, the shimmer animation stops."
  ]
} satisfies ComponentDoc;
