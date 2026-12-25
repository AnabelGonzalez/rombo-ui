#!/usr/bin/env node
/**
 * Rombo UI CLI: zero-dependency installer for Astro projects.
 * Usage:
 *   npx rombo-ui init [--force]
 *   npx rombo-ui add <component...> [--all] [--force]
 *   npx rombo-ui list
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, relative, resolve, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cwd = process.cwd();
const registry = JSON.parse(readFileSync(resolve(pkgRoot, 'registry/registry.json'), 'utf8'));

const args = process.argv.slice(2);
const force = args.includes('--force') || args.includes('-f');
const addAll = args.includes('--all');
const positional = args.filter((a) => !a.startsWith('-'));
const cmd = positional[0];

const writeOut = (relPath, content) => {
  const dest = resolve(cwd, relPath);
  const rel = relative(cwd, dest);
  if (!rel || rel.startsWith('..') || isAbsolute(rel)) {
    throw new Error(`Refusing to write outside the project directory: ${relPath}`);
  }
  if (existsSync(dest) && !force) {
    console.log(`  skip  ${relPath} (exists, use --force to overwrite)`);
    return false;
  }
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, content);
  console.log(`  write ${relPath}`);
  return true;
};

const patchTsconfig = () => {
  const file = resolve(cwd, 'tsconfig.json');
  if (!existsSync(file)) {
    console.log('  note  No tsconfig.json found. Add "paths": { "rombo/*": ["src/rombo/*"] } manually.');
    return;
  }
  try {
    const raw = readFileSync(file, 'utf8');
    if (raw.includes('"rombo/*"')) {
      console.log('  skip  tsconfig.json (rombo/* alias already present)');
      return;
    }
    const json = JSON.parse(raw.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, ''));
    json.compilerOptions ??= {};
    json.compilerOptions.baseUrl ??= '.';
    json.compilerOptions.paths ??= {};
    json.compilerOptions.paths['rombo/*'] = ['src/rombo/*'];
    writeFileSync(file, JSON.stringify(json, null, 2) + '\n');
    console.log('  patch tsconfig.json (added rombo/* path alias)');
  } catch {
    console.log('  note  Could not auto-patch tsconfig.json. Add "paths": { "rombo/*": ["src/rombo/*"] } manually.');
  }
};

const copyFonts = () => {
  const fontFiles = [
    ...[400, 500, 600].map((w) => `public/fonts/onest-latin-${w}-normal.woff2`),
    ...[400, 500, 600].map((w) => `public/fonts/newsreader-latin-${w}-normal.woff2`),
    'public/fonts/newsreader-latin-400-italic.woff2',
    ...[400, 500, 600].map((w) => `public/fonts/ibm-plex-sans-latin-${w}-normal.woff2`),
    'public/fonts/OFL.txt',
  ];
  for (const rel of fontFiles) {
    const src = resolve(pkgRoot, rel);
    const dest = resolve(cwd, rel);
    if (!existsSync(src)) continue;
    if (existsSync(dest) && !force) {
      console.log(`  skip  ${rel}`);
      continue;
    }
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(src, dest);
    console.log(`  write ${rel}`);
  }
};

const find = (name) => {
  const key = name.toLowerCase().replace(/[\s_-]+/g, '');
  if (key === 'icon' || key === 'icons') return registry.icon;
  return registry.components.find((c) => c.slug.replace(/-/g, '') === key || c.name.toLowerCase().replace(/\s+/g, '') === key);
};

if (!cmd || cmd === 'help') {
  console.log(`Rombo UI v${registry.version}

Usage:
  rombo-ui init                  Copy rombo.css, Onest fonts, and add tsconfig alias
  rombo-ui add <names...>        Copy one or more blocks/components and their dependencies
  rombo-ui add --all             Copy every block and component
  rombo-ui list                  List all available blocks and components

Flags:
  --force, -f                    Overwrite existing files`);
  process.exit(0);
}

if (cmd === 'list') {
  const byGroup = new Map();
  for (const c of registry.components) {
    if (!byGroup.has(c.group)) byGroup.set(c.group, []);
    byGroup.get(c.group).push(c);
  }
  for (const [group, items] of byGroup) {
    console.log(`\n${group}`);
    for (const c of items) console.log(`  ${c.slug.padEnd(22)} ${c.summary}`);
  }
  process.exit(0);
}

if (cmd === 'init') {
  console.log('Initializing Rombo UI...');
  for (const f of registry.base.files) writeOut(f.path, f.content);
  copyFonts();
  patchTsconfig();
  console.log('\nNext steps:');
  console.log("  1. Import 'rombo/styles/rombo.css' in your base layout.");
  console.log('  2. Add data-theme="dusk" data-mode="light" to <html> and class="r-root" to <body>.');
  console.log('  3. Run: npx rombo-ui add hero button table');
  process.exit(0);
}

if (cmd === 'add') {
  const names = addAll ? registry.components.map((c) => c.slug) : positional.slice(1);
  if (!names.length) {
    console.error('Specify at least one component name, or pass --all. Run `rombo-ui list` to see options.');
    process.exit(1);
  }
  const written = new Set();
  for (const name of names) {
    const c = find(name);
    if (!c) {
      console.error(`Unknown component "${name}". Run \`rombo-ui list\` to see available names.`);
      process.exit(1);
    }
    console.log(`Adding ${c.name}...`);
    for (const f of c.files) {
      if (written.has(f.path)) continue;
      written.add(f.path);
      writeOut(f.path, f.content);
    }
  }
  console.log('\nDone.');
  process.exit(0);
}

console.error(`Unknown command "${cmd}". Run \`rombo-ui help\`.`);
process.exit(1);
