import type { ComponentDoc } from '../types';

export default {
  "name": "Pricing table",
  "slug": "pricing-table",
  "group": "Display",
  "summary": "Switch between monthly and yearly. Each price rolls to its new amount.",
  "examples": [
    {
      "file": "basic",
      "title": "Three plans",
      "full": true,
      "text": "Mark one plan as featured to highlight it with the primary color."
    }
  ],
  "props": [
    {
      "name": "plans",
      "type": "Plan[]",
      "description": "Each plan has name, description, monthly, features, and can have featured, cta and href."
    },
    {
      "name": "yearlyDiscount",
      "type": "number",
      "description": "Discount for yearly billing, from 0 to 1. Yearly shows the monthly price after it.",
      "default": "0.2"
    },
    {
      "name": "currency",
      "type": "string",
      "description": "Symbol before each price.",
      "default": "'$'"
    }
  ],
  "a11y": [
    "The monthly and yearly choice is a group of two buttons with aria-pressed.",
    "Prices are announced as whole amounts when they change.",
    "Feature lists are real lists."
  ]
} satisfies ComponentDoc;
