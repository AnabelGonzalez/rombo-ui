import type { ComponentDoc } from '../types';

export default {
  "name": "Timeline",
  "slug": "timeline",
  "group": "Display",
  "summary": "Chronological list of milestones, company history, processes, or product roadmap items.",
  "examples": [
    {
      "file": "basic",
      "title": "Project roadmap",
      "text": "Mark completed or current milestones with active and optionally add icons, dates, and status badges."
    }
  ],
  "props": [
    {
      "name": "items",
      "type": "{ title: string; date?: string; description?: string; badge?: string; icon?: IconName; active?: boolean }[]",
      "description": "Ordered list of timeline entries."
    }
  ],
  "a11y": [
    "Renders a semantic ordered list (ol) with time elements for dates.",
    "Decorative markers and icons are marked aria-hidden."
  ]
} satisfies ComponentDoc;
