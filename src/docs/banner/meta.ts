import type { ComponentDoc } from '../types';

export default {
  "name": "Banner",
  "slug": "banner",
  "group": "Feedback",
  "summary": "Announcement or promotional strip with an optional icon, action link, and dismiss button.",
  "examples": [
    {
      "file": "basic",
      "title": "Announcement banners",
      "full": true,
      "text": "Use primary or accent tones for product launches and tint or surface tones for quiet site notices."
    }
  ],
  "props": [
    { "name": "tone", "type": "'tint' | 'primary' | 'accent' | 'surface'", "default": "'tint'", "description": "Background surface tone." },
    { "name": "layout", "type": "'full' | 'contained'", "default": "'full'", "description": "Edge-to-edge top bar with square corners (default) or rounded contained notice." },
    { "name": "bordered", "type": "boolean", "default": "true", "description": "Shows the border on surface banners. Set to false to remove it." },
    { "name": "icon", "type": "IconName", "description": "Optional leading icon." },
    { "name": "href", "type": "string", "description": "URL for the built-in action link." },
    { "name": "actionLabel", "type": "string", "description": "Label text for the built-in action link." },
    { "name": "dismissible", "type": "boolean", "default": "false", "description": "Shows a close button that hides the banner." }
  ],
  "slots": [
    { "name": "default", "description": "Banner message copy." },
    { "name": "actions", "description": "Custom buttons or links (overrides href and actionLabel)." }
  ],
  "events": [
    { "name": "rombo-dismiss", "detail": "undefined", "description": "Fired when the user dismisses the banner." }
  ],
  "a11y": [
    "Uses role=\"region\" with aria-label=\"Announcement\".",
    "Dismiss button is a native button with an explicit accessible label."
  ]
} satisfies ComponentDoc;
