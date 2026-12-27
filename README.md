# Rombo UI

Clean, modern interfaces for Astro. Animated components in plain CSS. No React and no Tailwind.

[Website](https://romboui.com) · [Docs](https://romboui.com/docs/)

![Rombo UI preview](https://romboui.com/og.png)

## Install

Run these in your Astro project:

```sh
npx rombo-ui init
npx rombo-ui add hero button
```

The files are copied into `src/rombo/`, so you can edit them.

## Use

```astro
---
import 'rombo/styles/rombo.css';
import Hero from 'rombo/components/Hero.astro';
import Button from 'rombo/components/Button.astro';
---
<html lang="en" data-theme="dusk" data-mode="light">
  <body class="r-root r-m-0">
    <Hero title="Hello">
      <Button slot="actions" variant="primary">Get started</Button>
    </Hero>
  </body>
</html>
```

Run `npx rombo-ui list` to see all 50+ components.

## Themes

- Themes: `dusk`, `peony`, `pistachio`, `apricot`, `lagoon`, `stone`
- Presets: `soft`, `editorial`, `technical`

Set them on `<html>` with `data-theme` and `data-preset`. For your own theme, set `--primary` and `--accent`.

## Use it with AI

Connect the MCP server so your assistant can find and add components:

```
https://mcp.romboui.com/mcp
```

**Claude Code:**

```sh
claude mcp add --transport http rombo-ui https://mcp.romboui.com/mcp
```

Or install the full Claude Code plugin (MCP server + agent skill):

```sh
claude plugin marketplace add AnabelGonzalez/rombo-ui
claude plugin install rombo-ui@rombo-ui
```

**OpenAI Codex:**

```sh
codex mcp add rombo-ui --url https://mcp.romboui.com/mcp
```

**Google Antigravity (`agy`):**

```sh
agy mcp add rombo-ui https://mcp.romboui.com/mcp
```

**Cursor** (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "rombo-ui": { "url": "https://mcp.romboui.com/mcp" }
  }
}
```

**Agent skill (`SKILL.md`):**

```sh
npx skills add AnabelGonzalez/rombo-ui
```

## Feedback

Bug reports and feedback are welcome in [Issues](https://github.com/AnabelGonzalez/rombo-ui/issues). Pull requests are not accepted.

## Licence

MIT (see [LICENSE](https://github.com/AnabelGonzalez/rombo-ui/blob/main/LICENSE)). The bundled fonts use the [SIL Open Font License 1.1](https://github.com/AnabelGonzalez/rombo-ui/blob/main/public/fonts/OFL.txt).
