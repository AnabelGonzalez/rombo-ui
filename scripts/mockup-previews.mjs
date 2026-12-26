// Compatibility command. The four previews are Astro routes in the main site.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
execFileSync(process.execPath, ['node_modules/.bin/astro', 'build'], {
  cwd: fileURLToPath(new URL('../', import.meta.url)), stdio: 'inherit'
});
