import type { ComponentDoc } from '../types';

export default {
  "name": "Carousel",
  "slug": "carousel",
  "group": "Display",
  "summary": "Swipe or use the arrows. Cards snap into place, and the active dot stretches.",
  "examples": [
    {
      "file": "basic",
      "title": "Testimonials",
      "full": true,
      "text": "Each child is one slide. Two show at a time on wide screens and one on mobile.",
      "code": `---
import Carousel from 'rombo/components/Carousel.astro';

const quotes = [
  ['The calmest hour of my week.', 'Priya S.'],
  ['Warm stones, warm towels, no rush.', 'Tom W.'],
  ['Booking took a minute.', 'Jules K.'],
];
---
<Carousel label="Testimonials">
  {quotes.map(([text, name]) => (
    <figure class="r-box">
      <blockquote>{text}</blockquote>
      <figcaption>{name}</figcaption>
    </figure>
  ))}
</Carousel>`
    }
  ],
  "props": [
    {
      "name": "label",
      "type": "string",
      "description": "Name of the carousel for screen readers."
    },
    {
      "name": "perView",
      "type": "1 | 2 | 3",
      "description": "Slides shown at once on wide screens.",
      "default": "2"
    },
    {
      "name": "mobilePerView",
      "type": "1 | 2",
      "description": "Slides shown at once on narrow containers (520px and below).",
      "default": "1"
    }
  ],
  "slots": [
    {
      "name": "default",
      "description": "The slides. Each direct child is one slide."
    }
  ],
  "a11y": [
    "The carousel is a labelled group, and each slide says its position, such as \"2 of 4\".",
    "Left and right arrow keys move between slides when the carousel has focus.",
    "Slides never move on their own."
  ]
} satisfies ComponentDoc;
