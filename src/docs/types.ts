/** Shape of one component's docs. The docs pages and the MCP registry both read these files. */
export interface PropDoc { name: string; type: string; default?: string; description: string }
export interface SlotDoc { name: string; description: string }
export interface EventDoc { name: string; detail: string; description: string }
export interface ExampleDoc { file: string; title: string; text: string; /** Clean usage snippet shown instead of the raw demo file. */ code?: string; /** Let the preview use the full width. */ full?: boolean }
export interface ComponentDoc {
  name: string;
  slug: string;
  group: 'Blocks' | 'Forms' | 'Actions' | 'Display' | 'Navigation' | 'Feedback';
  summary: string;
  examples: ExampleDoc[];
  props: PropDoc[];
  slots?: SlotDoc[];
  events?: EventDoc[];
  a11y: string[];
}
