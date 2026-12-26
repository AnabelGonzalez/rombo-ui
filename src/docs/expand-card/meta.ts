import type { ComponentDoc } from '../types';

export default {
  "name": "Expanding card",
  "slug": "expand-card",
  "group": "Display",
  "summary": "A card that expands into a modal detail view, then collapses back into place.",
  "examples": [
    {
      "file": "basic",
      "title": "Class cards",
      "text": "Add an image in the media slot and the longer content in the default slot.",
      "code": `---
import ExpandCard from 'rombo/components/ExpandCard.astro';
---
<ExpandCard title="Clay" subtitle="Three evenings">
  <!-- Replace with your own image -->
  <img slot="media" src="/images/clay.jpg" alt="Pottery wheel" />
  <p>Learn to center, pull, and trim. You take home two bowls after firing.</p>
</ExpandCard>`
    }
  ],
  "props": [
    {
      "name": "title",
      "type": "string",
      "description": "Card heading."
    },
    {
      "name": "subtitle",
      "type": "string",
      "description": "Short line under the heading."
    }
  ],
  "slots": [
    {
      "name": "media",
      "description": "Image shown on the card and at the top of the modal detail view."
    },
    {
      "name": "default",
      "description": "Content shown only in the modal detail view."
    }
  ],
  "a11y": [
    "The card is a button. The expanded view is a native dialog, so focus stays inside and Escape closes it.",
    "Focus returns to the card after closing.",
    "With reduced motion enabled, the modal opens and closes without scaling."
  ]
} satisfies ComponentDoc;
