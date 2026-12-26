import type { ComponentDoc } from '../types';

export default {
  "name": "FAQ section",
  "slug": "faq-section",
  "group": "Blocks",
  "summary": "FAQ block pairing a section header and optional CTA with Accordion in split, reversed, stacked, or centered layouts.",
  "examples": [
    {
      "file": "basic",
      "title": "Split FAQ (heading left, questions right)",
      "full": true,
      "text": "Places the heading, supporting paragraph, and optional action button on the left beside the accordion."
    },
    {
      "file": "stacked",
      "title": "Single-column centered FAQ",
      "full": true,
      "text": "Set layout=\"center\" (or layout=\"stack\" for left-aligned) to place the heading above a single centered column of questions."
    },
    {
      "file": "reversed",
      "title": "Reversed split FAQ (questions left, heading right)",
      "full": true,
      "text": "Set layout=\"split-reverse\" to place the questions on the left and the heading and paragraph on the right on wide screens."
    }
  ],
  "props": [
    {
      "name": "eyebrow",
      "type": "string",
      "description": "Optional small uppercase label above the heading."
    },
    {
      "name": "title",
      "type": "string",
      "description": "Section heading.",
      "default": "'Frequently asked questions'"
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Supporting paragraph under the heading."
    },
    {
      "name": "items",
      "type": "{ q: string; a: string }[]",
      "description": "Questions and answers."
    },
    {
      "name": "layout",
      "type": "'split' | 'split-reverse' | 'stack' | 'center'",
      "description": "Two-column split (heading left or right) or single-column stacked/centered layout.",
      "default": "'split'"
    },
    {
      "name": "marker",
      "type": "'icon' | 'button' | 'none'",
      "description": "How each accordion row toggle is styled.",
      "default": "'button'"
    },
    {
      "name": "icon",
      "type": "'arrow' | 'plus'",
      "description": "Which icon the toggle marker uses.",
      "default": "'plus'"
    },
    {
      "name": "open",
      "type": "number",
      "description": "Index of the item that starts open. Use -1 for all closed.",
      "default": "0"
    },
    {
      "name": "multiple",
      "type": "boolean",
      "description": "Allow multiple items to stay open at once.",
      "default": "false"
    }
  ],
  "slots": [
    {
      "name": "eyebrow",
      "description": "Custom eyebrow markup above the heading."
    },
    {
      "name": "title",
      "description": "Custom section heading markup (overrides title prop)."
    },
    {
      "name": "subtitle",
      "description": "Custom supporting copy markup (overrides subtitle prop)."
    },
    {
      "name": "default",
      "description": "Optional extra content rendered between the subtitle and action button."
    },
    {
      "name": "action",
      "description": "Optional CTA button rendered under the heading."
    }
  ],
  "a11y": [
    "Inherits full keyboard and ARIA disclosure behavior from Accordion.",
    "Keeps DOM reading order heading-first on mobile even when layout=\"split-reverse\" places the heading on the right on desktop.",
    "With reduced motion enabled, panels open without animating height."
  ]
} satisfies ComponentDoc;
