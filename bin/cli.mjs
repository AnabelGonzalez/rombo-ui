#!/usr/bin/env node
/**
 * Rombo UI CLI: zero-dependency installer for Astro projects.
 * Usage:
 *   npx rombo-ui init [--force]
 *   npx rombo-ui add <component...> [--all] [--with-examples] [--force]
 *   npx rombo-ui list
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, relative, resolve, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cwd = process.cwd();
const registry = JSON.parse(readFileSync(resolve(pkgRoot, 'registry/registry.json'), 'utf8'));
const allComponents = [...registry.components, registry.icon];
const aliases = registry.aliases ?? {};

const args = process.argv.slice(2);
const force = args.includes('--force') || args.includes('-f');
const addAll = args.includes('--all');
const withExamples = args.includes('--with-examples') || args.includes('--include-examples');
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

// Strips line and block comments from JSONC while preserving string literals (including globs like "src/**/*").
const stripJsonc = (raw) => {
  let out = '';
  let i = 0;
  let inStr = false;
  while (i < raw.length) {
    const ch = raw[i];
    const next = raw[i + 1];
    if (inStr) {
      out += ch;
      if (ch === '\\' && i + 1 < raw.length) {
        out += next;
        i += 2;
        continue;
      }
      if (ch === '"') inStr = false;
      i += 1;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += ch;
      i += 1;
      continue;
    }
    if (ch === '/' && next === '/') {
      i += 2;
      while (i < raw.length && raw[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < raw.length && !(raw[i] === '*' && raw[i + 1] === '/')) i += 1;
      i = Math.min(raw.length, i + 2);
      continue;
    }
    out += ch;
    i += 1;
  }
  // Remove trailing commas outside strings before } or ].
  let clean = '';
  inStr = false;
  for (let j = 0; j < out.length; j += 1) {
    const ch = out[j];
    if (inStr) {
      clean += ch;
      if (ch === '\\' && j + 1 < out.length) {
        clean += out[j + 1];
        j += 1;
      } else if (ch === '"') {
        inStr = false;
      }
      continue;
    }
    if (ch === '"') {
      inStr = true;
      clean += ch;
      continue;
    }
    if (ch === ',') {
      let k = j + 1;
      while (k < out.length && /\s/.test(out[k])) k += 1;
      if (out[k] === '}' || out[k] === ']') continue;
    }
    clean += ch;
  }
  return clean;
};

const parseJsonc = (raw) => JSON.parse(stripJsonc(raw));

/**
 * Finds the start/end character offsets of a JSONC object value at a given key path (e.g. ['compilerOptions', 'paths']).
 */
const findObjectRange = (raw, keyPath) => {
  const tokens = [];
  let i = 0;
  while (i < raw.length) {
    const ch = raw[i];
    const next = raw[i + 1];
    if (/\s/.test(ch)) { i += 1; continue; }
    if (ch === '/' && next === '/') {
      i += 2;
      while (i < raw.length && raw[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < raw.length && !(raw[i] === '*' && raw[i + 1] === '/')) i += 1;
      i = Math.min(raw.length, i + 2);
      continue;
    }
    if (ch === '"') {
      const start = i;
      i += 1;
      while (i < raw.length) {
        if (raw[i] === '\\') { i += 2; continue; }
        if (raw[i] === '"') { i += 1; break; }
        i += 1;
      }
      tokens.push({ type: 'string', value: JSON.parse(raw.slice(start, i)), start, end: i });
      continue;
    }
    if ('{}[]:,'.includes(ch)) {
      tokens.push({ type: ch, value: ch, start: i, end: i + 1 });
      i += 1;
      continue;
    }
    const start = i;
    while (i < raw.length && !/[\s{}[\]:,"/]/.test(raw[i])) i += 1;
    tokens.push({ type: 'literal', value: raw.slice(start, i), start, end: i });
  }

  // Locate matching closing brace for an object starting at token index `openIdx`.
  const closingBrace = (openIdx) => {
    let depth = 0;
    for (let t = openIdx; t < tokens.length; t += 1) {
      if (tokens[t].type === '{') depth += 1;
      else if (tokens[t].type === '}') {
        depth -= 1;
        if (depth === 0) return t;
      }
    }
    return -1;
  };

  let objOpen = tokens.findIndex((t) => t.type === '{');
  if (objOpen === -1) return null;
  let objClose = closingBrace(objOpen);
  if (objClose === -1) return null;

  for (const key of keyPath) {
    let found = -1;
    let depth = 0;
    for (let t = objOpen + 1; t < objClose; t += 1) {
      const tok = tokens[t];
      if (tok.type === '{' || tok.type === '[') { depth += 1; continue; }
      if (tok.type === '}' || tok.type === ']') { depth -= 1; continue; }
      if (depth === 0 && tok.type === 'string' && tok.value === key && tokens[t + 1]?.type === ':') {
        found = t + 2;
        break;
      }
    }
    if (found === -1 || tokens[found]?.type !== '{') return null;
    objOpen = found;
    objClose = closingBrace(objOpen);
    if (objClose === -1) return null;
  }

  const prevTok = objClose > objOpen + 1 ? tokens[objClose - 1] : null;
  return {
    openPos: tokens[objOpen].start,
    closePos: tokens[objClose].start,
    hasEntries: Boolean(prevTok),
    needsComma: Boolean(prevTok && prevTok.type !== ','),
    lastEntryEnd: prevTok ? prevTok.end : tokens[objOpen].end,
  };
};

const detectIndent = (raw, pos) => {
  const lineStart = raw.lastIndexOf('\n', pos) + 1;
  const match = raw.slice(lineStart, pos).match(/^([ \t]*)/);
  return match ? match[1] : '';
};

const insertObjectProps = (raw, range, propLines) => {
  const baseIndent = detectIndent(raw, range.closePos);
  const unit = raw.includes('\t') ? '\t' : '  ';
  const entryIndent = baseIndent + unit;
  const formatted = propLines.map((line) => `${entryIndent}${line}`).join(',\n');
  if (!range.hasEntries) {
    const existing = raw.slice(range.openPos + 1, range.closePos);
    const trimmed = existing.trimEnd();
    const inside = trimmed.trim()
      ? `${trimmed}\n${formatted}\n${baseIndent}`
      : `\n${formatted}\n${baseIndent}`;
    return raw.slice(0, range.openPos + 1) + inside + raw.slice(range.closePos);
  }
  const prefix = range.needsComma ? ',' : '';
  const insertion = `${prefix}\n${formatted}`;
  return raw.slice(0, range.lastEntryEnd) + insertion + raw.slice(range.lastEntryEnd);
};

const patchTsconfig = () => {
  const file = resolve(cwd, 'tsconfig.json');
  if (!existsSync(file)) {
    console.log('  note  No tsconfig.json found. Add "paths": { "rombo/*": ["src/rombo/*"] } manually.');
    return;
  }
  try {
    const raw = readFileSync(file, 'utf8');
    const parsed = parseJsonc(raw);
    if (parsed?.compilerOptions?.paths?.['rombo/*']) {
      console.log('  skip  tsconfig.json (rombo/* alias already present)');
      return;
    }

    let updated = raw;
    const pathsRange = findObjectRange(updated, ['compilerOptions', 'paths']);
    if (pathsRange) {
      updated = insertObjectProps(updated, pathsRange, ['"rombo/*": ["src/rombo/*"]']);
      if (parsed.compilerOptions.baseUrl === undefined) {
        const coRange = findObjectRange(updated, ['compilerOptions']);
        if (coRange) updated = insertObjectProps(updated, coRange, ['"baseUrl": "."']);
      }
    } else {
      const coRange = findObjectRange(updated, ['compilerOptions']);
      if (coRange) {
        const props = [];
        if (parsed.compilerOptions.baseUrl === undefined) props.push('"baseUrl": "."');
        const unit = updated.includes('\t') ? '\t' : '  ';
        const indent = detectIndent(updated, coRange.closePos) + unit;
        props.push(`"paths": {\n${indent}${unit}"rombo/*": ["src/rombo/*"]\n${indent}}`);
        updated = insertObjectProps(updated, coRange, props);
      } else {
        const rootRange = findObjectRange(updated, []);
        if (!rootRange) throw new Error('Invalid root object');
        const unit = updated.includes('\t') ? '\t' : '  ';
        const indent = detectIndent(updated, rootRange.closePos) + unit;
        updated = insertObjectProps(updated, rootRange, [
          `"compilerOptions": {\n${indent}${unit}"baseUrl": ".",\n${indent}${unit}"paths": {\n${indent}${unit}${unit}"rombo/*": ["src/rombo/*"]\n${indent}${unit}}\n${indent}}`,
        ]);
      }
    }

    // Verify the patched JSONC parses cleanly before writing.
    const verified = parseJsonc(updated);
    if (!verified?.compilerOptions?.paths?.['rombo/*']) {
      throw new Error('Verification failed');
    }
    writeFileSync(file, updated);
    console.log('  patch tsconfig.json (added rombo/* path alias)');
  } catch {
    console.log('  note  Could not auto-patch tsconfig.json. Add "paths": { "rombo/*": ["src/rombo/*"] } manually.');
  }
};

const copyFonts = () => {
  const fontFiles = (registry.base.fonts ?? []).map((f) => f.path);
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

const normalizeKey = (name) => name.toLowerCase().replace(/[\s_-]+/g, '');

const find = (name) => {
  const key = normalizeKey(name);
  const resolved = aliases[key];
  if (resolved) return allComponents.find((c) => c.slug === resolved);
  return allComponents.find((c) => c.slug.replace(/-/g, '') === key || c.name.toLowerCase().replace(/\s+/g, '') === key);
};

const editDistance = (a, b) => {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;
  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return dp[m][n];
};

const suggestClosest = (name, limit = 3) => {
  const key = normalizeKey(name);
  if (!key) return [];
  return allComponents
    .map((c) => {
      const slugKey = c.slug.replace(/-/g, '');
      const dist = slugKey.includes(key) || key.includes(slugKey) ? 0.5 : editDistance(key, slugKey);
      return { slug: c.slug, dist };
    })
    .filter((x) => x.dist <= Math.max(3, Math.ceil(key.length * 0.45)))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, limit)
    .map((x) => x.slug);
};

if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') {
  console.log(`Rombo UI v${registry.version}

Usage:
  rombo-ui init                  Copy rombo.css, self-hosted fonts (Onest, EB Garamond, IBM Plex Sans), and add tsconfig alias
  rombo-ui add <names...>        Copy one or more blocks/components and their dependencies
  rombo-ui add --all             Copy every block and component
  rombo-ui list                  List all available blocks and components

Flags:
  --with-examples                Also install components used in the documentation examples
  --force, -f                    Overwrite existing files`);
  process.exit(0);
}

if (cmd === 'list') {
  const byGroup = new Map();
  for (const c of allComponents) {
    const group = c.group || 'Display';
    if (!byGroup.has(group)) byGroup.set(group, []);
    byGroup.get(group).push(c);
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
  console.log('  2. Add data-theme="dusk" data-mode="light" to <html> and class="r-root r-m-0" to <body>.');
  console.log('  3. Run: npx rombo-ui add hero button table');
  process.exit(0);
}

if (cmd === 'add') {
  const names = addAll ? allComponents.map((c) => c.slug) : positional.slice(1);
  if (!names.length) {
    console.error('Specify at least one component name, or pass --all. Run `rombo-ui list` to see options.');
    process.exit(1);
  }

  const queue = [];
  const seenSlugs = new Set();
  for (const name of names) {
    const c = find(name);
    if (!c) {
      const suggestions = suggestClosest(name);
      const hint = suggestions.length ? ` Did you mean: ${suggestions.join(', ')}?` : '';
      console.error(`Unknown component "${name}".${hint} Run \`rombo-ui list\` to see available names.`);
      process.exit(1);
    }
    if (!seenSlugs.has(c.slug)) {
      seenSlugs.add(c.slug);
      queue.push(c);
    }
  }

  if (withExamples) {
    for (let i = 0; i < queue.length; i += 1) {
      for (const depSlug of queue[i].exampleDependencies ?? []) {
        if (seenSlugs.has(depSlug)) continue;
        const dep = find(depSlug);
        if (dep) {
          seenSlugs.add(dep.slug);
          queue.push(dep);
        }
      }
    }
  }

  const written = new Set();
  for (const c of queue) {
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
