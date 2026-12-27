import type { ComponentDoc } from '../types';

export default {
  "name": "Navbar",
  "slug": "navbar",
  "group": "Navigation",
  "summary": "Responsive top navigation bar that shrinks on scroll and folds into a mobile drawer.",
  "examples": [
    {
      "file": "basic",
      "title": "Site header",
      "text": "Scroll inside the frame to see it shrink. Narrow the window to see the menu. The links also fold into it at any width where they do not fit on one line.",
      "code": `---
import Navbar from 'rombo/components/Navbar.astro';
import Button from 'rombo/components/Button.astro';

const links = [
  { label: 'Sessions', href: '/sessions' },
  { label: 'Classes', href: '/classes' },
  { label: 'About', href: '/about' },
];
---
<Navbar brand="Still Room" links={links}>
  <Button slot="action" variant="primary">Book</Button>
  <Button slot="drawer" variant="primary" block>Book</Button>
</Navbar>`
    },
    {
      "file": "no-dividers",
      "title": "Without menu dividers",
      "full": true,
      "text": "Set drawerDividers={false} to remove the divider lines between links and the action button inside the mobile menu.",
      "code": `---
import Navbar from 'rombo/components/Navbar.astro';
import Button from 'rombo/components/Button.astro';

const links = [
  { label: 'Sessions', href: '/sessions' },
  { label: 'Classes', href: '/classes' },
  { label: 'About', href: '/about' },
];
---
<Navbar brand="Still Room" links={links} drawerDividers={false}>
  <Button slot="action" variant="primary">Book</Button>
  <Button slot="drawer" variant="primary" block>Book</Button>
</Navbar>`
    }
  ],
  "props": [
    {
      "name": "brand",
      "type": "string",
      "description": "Site name on the left (ignored when using the brand slot)."
    },
    {
      "name": "brandHref",
      "type": "string",
      "description": "URL linked by the brand name.",
      "default": "'/'"
    },
    {
      "name": "links",
      "type": "{ label: string; href: string }[]",
      "description": "Main links."
    },
    {
      "name": "layout",
      "type": "'full' | 'contained' | 'floating'",
      "description": "Full-width bar with an internal var(--container) wrapper (default), contained box, or floating detached bar. Do not add .r-container directly to Navbar.",
      "default": "'full'"
    },
    {
      "name": "tone",
      "type": "'surface' | 'page' | 'tint'",
      "description": "Solid flat background surface (surface by default, page to blend with the page until scrolled, or tint for a pastel bar).",
      "default": "'surface'"
    },
    {
      "name": "bordered",
      "type": "boolean",
      "description": "Shows the bottom (or outer) border. Set to false to remove the border across all tones and scroll states.",
      "default": "true"
    },
    {
      "name": "drawerDividers",
      "type": "boolean",
      "description": "Shows divider lines above mobile links and the drawer action. Set to false for a plain menu. The outer border is controlled separately by bordered.",
      "default": "true"
    },
    {
      "name": "scrollTarget",
      "type": "string",
      "description": "CSS selector of a scrolling box to watch. Leave it out to watch the page."
    }
  ],
  "slots": [
    {
      "name": "brand",
      "description": "Custom logo or brand link markup (overrides brand and brandHref)."
    },
    {
      "name": "action",
      "description": "The main action, such as a Book button. Hidden on phones, so repeat it in the drawer slot."
    },
    {
      "name": "drawer",
      "description": "Optional action or content rendered inside the mobile slide-down menu."
    }
  ],
  "a11y": [
    "The links sit in a labelled nav element.",
    "The menu button has aria-expanded and keeps the closed mobile drawer inert so hidden links cannot receive keyboard focus.",
    "Pressing Escape closes the mobile menu and returns focus to the menu button.",
    "With reduced motion enabled, the header and menu toggle without sliding."
  ]
} satisfies ComponentDoc;
