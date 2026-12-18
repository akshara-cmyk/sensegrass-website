// Finds the Sensegrass database address, the same way version 1 did: from the environment or from
// a .env file in the project. Read on the server only; it never reaches the browser.
//
// Looked for, in this order:
//   1. the environment variable MONGODB_URI
//   2. a Docker build secret at /run/secrets/mongodb_uri
//   3. a .env.production, .env.local or .env file in the project folder (or next to this file),
//      with a line MONGODB_URI=... (version 1's name NEXT_PUBLIC_MONGODB_URI is accepted too)
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const NAMES = ['MONGODB_URI', 'NEXT_PUBLIC_MONGODB_URI'];
const FILES = ['.env.production', '.env.local', '.env'];

function fromEnvFile(file) {
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch { return ''; }
  const found = {};
  for (const raw of text.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const m = raw.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || !NAMES.includes(m[1])) continue;
    let v = m[2];
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    else v = v.replace(/\s+#.*$/, '');
    if (v) found[m[1]] = v;
  }
  return found.MONGODB_URI || found.NEXT_PUBLIC_MONGODB_URI || '';
}

export function databaseUrl(dirs = [process.cwd(), path.resolve(here, '..'), here]) {
  if (process.env.MONGODB_URI && process.env.MONGODB_URI.trim()) return process.env.MONGODB_URI.trim();
  try { const s = fs.readFileSync('/run/secrets/mongodb_uri', 'utf8').trim(); if (s) return s; } catch { /* none */ }
  for (const dir of [...new Set(dirs)]) {
    for (const f of FILES) {
      const v = fromEnvFile(path.join(dir, f));
      if (v) return v.trim();
    }
  }
  return '';
}
