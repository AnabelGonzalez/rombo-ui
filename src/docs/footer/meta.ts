import type { ComponentDoc } from '../types';

export default {
  "name": "Footer",
  "slug": "footer",
  "group": "Blocks",
  "summary": "Multi-column site footer with brand summary, link groups, optional extra slot, and copyright row.",
  "examples": [
    {
      "file": "basic",
      "title": "Contained footer",
      "full": true,
      "text": "The default contained layout renders inside a rounded card surface."
    },
    {
      "file": "full",
      "title": "Full-width footer",
      "full": true,
      "text": "Set layout=\"full\" for an edge-to-edge site footer whose inner columns align to var(--container)."
    },
    {
      "file": "minimal",
      "title": "Minimal inline footer",
      "full": true,
      "text": "Set variant=\"minimal\" (or \"centered\") with a flat links array when a site only needs a single row of links."
    }
  ],
  "props": [
    {
      "name": "brand",
      "type": "string",
      "description": "Brand name linked to the home page."
    },
    {
      "name": "brandHref",
      "type": "string",
      "description": "URL linked by the brand name.",
      "default": "'/'"
    },
    {
      "name": "description",
      "type": "string",
      "description": "Short description under the brand name."
    },
    {
      "name": "columns",
      "type": "{ title: string; links: { label: string; href: string }[] }[]",
      "description": "Navigation link columns (used by the default columns variant)."
    },
    {
      "name": "links",
      "type": "{ label: string; href: string }[]",
      "description": "Flat horizontal link list for minimal and centered variants."
    },
    {
      "name": "copyright",
      "type": "string",
      "description": "Bottom copyright or legal line."
    },
    {
      "name": "variant",
      "type": "'columns' | 'minimal' | 'centered'",
      "description": "Multi-column grid, single-row inline bar, or centered footer.",
      "default": "'columns'"
    },
    {
      "name": "layout",
      "type": "'contained' | 'full'",
      "description": "Contained card footer or full-width edge-to-edge site footer.",
      "default": "'contained'"
    },
    {
      "name": "tone",
      "type": "'surface' | 'page' | 'tint'",
      "description": "Background surface tone.",
      "default": "'surface'"
    },
    {
      "name": "bordered",
      "type": "boolean",
      "description": "Shows the outer (or top) border. Set to false to remove it.",
      "default": "true"
    }
  ],
  "slots": [
    {
      "name": "brand",
      "description": "Custom logo or brand markup (overrides brand prop)."
    },
    {
      "name": "description",
      "description": "Custom brand description markup (overrides description prop)."
    },
    {
      "name": "extra",
      "description": "Optional content under the brand description, such as social links or a ThemeSwitch."
    },
    {
      "name": "copyright",
      "description": "Custom bottom legal or copyright markup (overrides copyright prop)."
    }
  ],
  "a11y": [
    "Uses a semantic footer landmark.",
    "Each link column is a labelled nav element."
  ]
} satisfies ComponentDoc;
