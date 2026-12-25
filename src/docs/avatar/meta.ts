import type { ComponentDoc } from '../types';

export default {
  "name": "Avatar",
  "slug": "avatar",
  "group": "Display",
  "summary": "Circular user image or initials badge in three sizes.",
  "examples": [
    { "file": "basic", "title": "Sizes and tones", "text": "Shows initials automatically when no src image is passed." }
  ],
  "props": [
    { "name": "name", "type": "string", "description": "User name used for alt text and initials." },
    { "name": "src", "type": "string", "description": "Optional image URL." },
    { "name": "size", "type": "'sm' | 'md' | 'lg'", "description": "32, 40, or 52px circle.", "default": "'md'" },
    { "name": "tone", "type": "'primary' | 'accent' | 'tint'", "description": "Background color for initials.", "default": "'primary'" }
  ],
  "a11y": [
    "Uses alt text when an image is provided, and role=\"img\" with aria-label for initials."
  ]
} satisfies ComponentDoc;
