import type { ComponentDoc } from '../types';

export default {
  "name": "Kbd",
  "slug": "kbd",
  "group": "Display",
  "summary": "Styled keyboard key or shortcut badge.",
  "examples": [
    { "file": "basic", "title": "Keys and sizes", "text": "Use size=\"sm\" for compact inline shortcuts." }
  ],
  "props": [
    { "name": "size", "type": "'sm' | 'md'", "description": "Key badge size.", "default": "'md'" }
  ],
  "slots": [{ "name": "default", "description": "Key symbol or label." }],
  "a11y": ["Uses the semantic kbd HTML element."]
} satisfies ComponentDoc;
