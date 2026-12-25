import type { ComponentDoc } from '../types';

export default {
  "name": "Video player",
  "slug": "video-player",
  "group": "Display",
  "summary": "Click-to-play video or iframe embed with a custom thumbnail poster so pages stay fast until played.",
  "examples": [
    {
      "file": "basic",
      "title": "Custom thumbnail poster",
      "full": true,
      "text": "Pass a poster image URL or custom poster slot. The video or embed iframe only loads after the visitor clicks play."
    }
  ],
  "props": [
    { "name": "src", "type": "string", "description": "Direct video file URL, or embed URL when embed is true." },
    { "name": "title", "type": "string", "description": "Accessible title for the play button and iframe." },
    { "name": "poster", "type": "string", "description": "Optional thumbnail image URL shown before playback." },
    { "name": "embed", "type": "boolean", "default": "false", "description": "Render an iframe embed (e.g. YouTube or Vimeo) instead of a native video element." },
    { "name": "ratio", "type": "'16-9' | '4-3' | 'square'", "default": "'16-9'", "description": "Aspect ratio of the video frame." },
    { "name": "caption", "type": "string", "description": "Optional figcaption below the player." }
  ],
  "slots": [
    { "name": "poster", "description": "Custom thumbnail markup (image, picture, or SVG) shown before playback." }
  ],
  "events": [
    { "name": "rombo-play", "detail": "{ src: string }", "description": "Fired when the visitor activates playback." }
  ],
  "a11y": [
    "Play overlay is a native button with aria-label=\"Play video: <title>\".",
    "Avoids autoplaying video on page load and respects prefers-reduced-motion."
  ]
} satisfies ComponentDoc;
