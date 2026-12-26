import type { ComponentDoc } from '../types';

export default {
  "name": "Toast",
  "slug": "toast",
  "group": "Feedback",
  "summary": "Transient notification toaster that stacks status messages with auto-dismiss and optional undo actions.",
  "examples": [
    {
      "file": "basic",
      "title": "Show a toast",
      "text": "Place one Toaster on the page, then call toast() from any script.",
      "code": `---
import Toaster from 'rombo/components/Toaster.astro';
---
<Toaster />

<script>
  import { toast } from 'rombo/lib/toast';

  toast('Draft saved', { kind: 'success' });
  toast('Upload failed', {
    kind: 'error',
    action: { label: 'Retry', onClick: () => toast('Upload finished') },
  });
</script>`
    }
  ],
  "props": [
    {
      "name": "tone",
      "type": "'match' | 'contrast'",
      "description": "Match gives toasts in the page colours. Contrast gives dark toasts on a light page.",
      "default": "'match'"
    },
    {
      "name": "position",
      "type": "'fixed' | 'inline'",
      "description": "Fixed sits in the corner of the screen. Inline stays inside its parent.",
      "default": "'fixed'"
    }
  ],
  "events": [
    {
      "name": "toast(message, options)",
      "detail": "{ kind?, action?, duration? }",
      "description": "Function from rombo/lib/toast. kind is success, info or error. action adds one button."
    }
  ],
  "a11y": [
    "The toaster is a polite live region, so messages are read without interrupting.",
    "A toast waits while the pointer or focus is on it.",
    "Each toast has a close button.",
    "With reduced motion enabled, toasts appear and dismiss without animation."
  ]
} satisfies ComponentDoc;
