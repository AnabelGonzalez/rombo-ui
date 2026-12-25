import type { ComponentDoc } from '../types';

export default {
  "name": "Rolling number",
  "slug": "rolling-number",
  "group": "Display",
  "summary": "Each digit rolls to its new value. Digits that stay the same do not move.",
  "examples": [
    {
      "file": "basic",
      "title": "Change the value",
      "text": "Update el.value or the value attribute from your script and the digits roll.",
      "code": `---
import RollingNumber from 'rombo/components/RollingNumber.astro';
---
<RollingNumber value={1240} prefix="$" id="total" />

<script>
  const total = document.getElementById('total') as HTMLElement & { value: number };
  total.value = 1850;
</script>`
    },
    {
      "file": "stepper",
      "title": "Stepper",
      "text": "A quantity and a total that update together.",
      "code": `---
import RollingNumber from 'rombo/components/RollingNumber.astro';
import Button from 'rombo/components/Button.astro';
---
<Button variant="soft" icon="remove" iconOnly id="less" aria-label="Decrease" />
<RollingNumber value={3} id="qty" />
<Button variant="primary" icon="add" iconOnly id="more" aria-label="Increase" />
<RollingNumber value={57} prefix="$" id="sum" />

<script>
  let count = 3;
  const qty = document.getElementById('qty') as HTMLElement & { value: number };
  const sum = document.getElementById('sum') as HTMLElement & { value: number };
  const set = (n: number) => {
    count = Math.max(1, Math.min(12, n));
    qty.value = count;
    sum.value = count * 19;
  };
  document.getElementById('less')!.addEventListener('click', () => set(count - 1));
  document.getElementById('more')!.addEventListener('click', () => set(count + 1));
</script>`
    }
  ],
  "props": [
    {
      "name": "value",
      "type": "number",
      "description": "Starting value. Update it later with el.value = 42 or el.setAttribute('value', '42')."
    },
    {
      "name": "prefix",
      "type": "string",
      "description": "Text before the number, such as $.",
      "default": "''"
    },
    {
      "name": "suffix",
      "type": "string",
      "description": "Text after the number, such as %.",
      "default": "''"
    }
  ],
  "a11y": [
    "The element has role=\"status\", so a new value is announced once.",
    "Screen readers hear the full number, not each digit.",
    "With reduced motion enabled, the number updates immediately."
  ]
} satisfies ComponentDoc;
