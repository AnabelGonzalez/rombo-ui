import type { ComponentDoc } from '../types';

export default {
  "name": "Dropdown",
  "slug": "dropdown",
  "group": "Actions",
  "summary": "Accessible dropdown action menu with keyboard navigation, icons, shortcuts, and automatic edge alignment.",
  "examples": [
    {
      "file": "basic",
      "title": "Account menu",
      "text": "Items can have an icon, a shortcut and a line above them."
    },
    {
      "file": "select",
      "title": "Listen for a choice",
      "text": "Items without an href send a select event with their label.",
      "code": `---
import Dropdown from 'rombo/components/Dropdown.astro';
---
<Dropdown id="sort" label="Sort by" items={[
  { label: 'Newest', icon: 'time' },
  { label: 'Price', icon: 'price' },
  { label: 'Rating', icon: 'rating' },
]} />

<script>
  document.getElementById('sort')!.addEventListener('select', (e) => {
    console.log((e as CustomEvent<string>).detail);
  });
</script>`
    }
  ],
  "props": [
    {
      "name": "label",
      "type": "string",
      "description": "Text on the button that opens the menu."
    },
    {
      "name": "items",
      "type": "Item[]",
      "description": "Menu items. Each has label, and can have icon, href, shortcut and divider."
    },
    {
      "name": "align",
      "type": "'left' | 'right'",
      "description": "Preferred menu alignment relative to the trigger (flips automatically near screen edges).",
      "default": "'left'"
    }
  ],
  "events": [
    {
      "name": "select",
      "detail": "string",
      "description": "The label of the chosen item. Sent for items without an href."
    }
  ],
  "a11y": [
    "The button has aria-haspopup and aria-expanded. Items use the menu and menuitem roles.",
    "Arrow Down opens the menu. Arrow keys, Home and End move the highlight. Escape and Tab close it.",
    "Focus returns to the button when the menu closes."
  ]
} satisfies ComponentDoc;
