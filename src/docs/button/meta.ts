import type { ComponentDoc } from '../types';

export default {
  "name": "Button",
  "slug": "button",
  "group": "Actions",
  "summary": "Interactive button or link with four visual variants, icon slots, and built-in loading and done states.",
  "examples": [
    {
      "file": "variants",
      "title": "Variants",
      "text": "Four levels of emphasis. Outline and ghost have no border until hovered."
    },
    {
      "file": "sizes",
      "title": "Sizes",
      "text": "Each step grows by the same amount: 36, 44 and 52px tall."
    },
    {
      "file": "saving",
      "title": "Saving state",
      "text": "Shows a spinner, then the done label. The width stays the same."
    },
    {
      "file": "icons",
      "title": "Icons and links",
      "text": "Add an icon before or after the label, or use an icon on its own. Pass href to get a link."
    },
    {
      "file": "motion",
      "title": "Icon motion",
      "text": "Pass iconMotion to animate the icon when the button is hovered or focused. Nudge moves it the way it points."
    }
  ],
  "props": [
    {
      "name": "variant",
      "type": "'primary' | 'soft' | 'outline' | 'ghost'",
      "description": "How much the button stands out. Use one primary button per area.",
      "default": "'outline'"
    },
    {
      "name": "size",
      "type": "'sm' | 'md' | 'lg'",
      "description": "Height 36, 44 or 52px. Text and icon scale with it.",
      "default": "'md'"
    },
    {
      "name": "icon",
      "type": "IconName",
      "description": "Icon before the label."
    },
    {
      "name": "iconEnd",
      "type": "IconName",
      "description": "Icon after the label."
    },
    {
      "name": "iconOnly",
      "type": "boolean",
      "description": "Square button with no visible text. Needs aria-label.",
      "default": "false"
    },
    {
      "name": "iconMotion",
      "type": "'nudge' | 'spin' | 'pop' | 'wiggle'",
      "description": "Animates the icon when the button is hovered or focused. Off by default."
    },
    {
      "name": "href",
      "type": "string",
      "description": "Renders a link that looks like a button."
    },
    {
      "name": "type",
      "type": "'button' | 'submit' | 'reset'",
      "description": "Button type inside a form.",
      "default": "'button'"
    },
    {
      "name": "doneLabel",
      "type": "string",
      "description": "Label shown after the action succeeds. Set aria-busy and data-state from your script."
    },
    {
      "name": "pressed",
      "type": "boolean",
      "description": "Makes it a toggle button with aria-pressed."
    },
    {
      "name": "block",
      "type": "boolean",
      "description": "Fills the width of its container.",
      "default": "false"
    }
  ],
  "slots": [
    {
      "name": "default",
      "description": "The label."
    }
  ],
  "a11y": [
    "Uses a real button element, or a link when you pass href.",
    "While saving, set aria-busy=\"true\". The done label is read out when it appears.",
    "Icon only buttons need an aria-label.",
    "With reduced motion enabled, press feedback, label transitions, and icon motion happen without animation."
  ]
} satisfies ComponentDoc;
