import type { ComponentDoc } from '../types';

export default {
  name: 'Button group',
  slug: 'button-group',
  group: 'Actions',
  summary: 'Segmented row of mutually exclusive buttons with a sliding active highlight.',
  examples: [
    {
      file: 'basic',
      title: 'Basic button group',
      text: 'Pass an array of labels or option objects. The active highlight slides smoothly between options. When the options do not all fit, the row scrolls sideways.',
    },
    {
      file: 'icons',
      title: 'Compact with icons and full width',
      text: 'Combine size="sm", fullWidth, and icons for toolbars, view switchers, or filter bars.',
    },
  ],
  props: [
    {
      name: 'items',
      type: '(string | { label: string; value?: string; icon?: IconName; disabled?: boolean })[]',
      description: 'Options displayed in the segmented bar.',
    },
    {
      name: 'label',
      type: 'string',
      description: 'Accessible aria-label describing the group.',
    },
    {
      name: 'selected',
      type: 'number',
      description: 'Zero-based index of the initially active option.',
      default: '0',
    },
    {
      name: 'size',
      type: "'sm' | 'md'",
      description: 'Button height and padding density.',
      default: "'md'",
    },
    {
      name: 'fullWidth',
      type: 'boolean',
      description: 'Stretches the group to fill its container width.',
      default: 'false',
    },
  ],
  events: [
    {
      name: 'change',
      detail: '{ index: number; value: string; label: string }',
      description: 'Dispatched when the user selects a different option.',
    },
  ],
  a11y: [
    'Renders a role="group" container with an accessible aria-label.',
    'Updates aria-pressed on each button as selection changes.',
    'Respects prefers-reduced-motion by disabling the sliding transition.',
  ],
} satisfies ComponentDoc;
