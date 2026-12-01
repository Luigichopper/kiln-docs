#!/usr/bin/env node
/**
 * Freezes the current documentation (`docs/getting-started`, `docs/guides`,
 * `docs/reference`, `docs/explorer.md`) into a standalone version snapshot under
 * `docs/<version>/` so past language versions continue to coexist cleanly.
 *
 * Usage:
 *   npm run docs:version -- v0.1
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const docsDir = path.join(repoRoot, 'docs');

const arg = process.argv[2];
if (!arg || arg === '--help' || arg === '-h') {
  console.log('Usage: npm run docs:version -- <version>   (example: v0.1)');
  process.exit(arg ? 0 : 1);
}

if (!/^v\d+\.\d+(\.\d+)?$/.test(arg)) {
  console.error(`Error: invalid version '${arg}'. Expected format like 'v0.1' or 'v1.0'.`);
  process.exit(1);
}

const targetDir = path.join(docsDir, arg);
if (fs.existsSync(targetDir)) {
  console.error(`Error: snapshot directory 'docs/${arg}' already exists.`);
  process.exit(1);
}

const dirsToCopy = ['getting-started', 'guides', 'reference'];
const filesToCopy = ['explorer.md'];

fs.mkdirSync(targetDir, { recursive: true });

for (const dirName of dirsToCopy) {
  const src = path.join(docsDir, dirName);
  const dst = path.join(targetDir, dirName);
  if (fs.existsSync(src)) {
    fs.cpSync(src, dst, { recursive: true });
  }
}

for (const fileName of filesToCopy) {
  const src = path.join(docsDir, fileName);
  const dst = path.join(targetDir, fileName);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
  }
}

const landing = `# Kiln ${arg} Documentation (Snapshot)

You are browsing the frozen **${arg}** documentation snapshot.

- [Installation & Editor Setup](/${arg}/getting-started/installation)
- [Your First Mod](/${arg}/getting-started/first-mod)
- [Declarations Index](/${arg}/reference/declarations)
- [Support Matrix](/${arg}/reference/support-matrix)
- [Output Explorer](/${arg}/explorer)
`;
fs.writeFileSync(path.join(targetDir, 'index.md'), landing, 'utf8');

function rewriteMarkdownLinks(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      rewriteMarkdownLinks(full);
    } else if (entry.isFile() && entry.name.endsWith('.md') && !(dir === targetDir && entry.name === 'index.md')) {
      const raw = fs.readFileSync(full, 'utf8');
      const updated = raw
        .replace(/\]\(\/(getting-started|guides|reference)\//g, `](/${arg}/$1/`)
        .replace(/\]\(\/explorer\)/g, `](/${arg}/explorer)`);
      if (updated !== raw) {
        fs.writeFileSync(full, updated, 'utf8');
      }
    }
  }
}

rewriteMarkdownLinks(targetDir);

console.log(`Created docs snapshot at docs/${arg}/`);
console.log('');
console.log('Next steps:');
console.log(`1. Edit docs/.vitepress/versions.ts and add '${arg}' to ARCHIVED_VERSIONS:`);
console.log(`   { id: '${arg}', label: '${arg}', mcRange: 'MC 1.21.1–1.21.5', prefix: '/${arg}' }`);
console.log('2. Update CURRENT_VERSION in docs/.vitepress/versions.ts to the new version.');
console.log('3. Run `npm run docs:build` to verify zero dead links.');
