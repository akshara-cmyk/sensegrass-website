import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { databaseUrl } from '../server/dburl.mjs';

function dirWith(files) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'dburl-'));
  for (const [n, t] of Object.entries(files)) fs.writeFileSync(path.join(d, n), t);
  return d;
}

test('reads the database address from .env like version 1', () => {
  const saved = process.env.MONGODB_URI; delete process.env.MONGODB_URI;
  try {
    assert.equal(databaseUrl([dirWith({ '.env': '# comment\nOTHER=1\nMONGODB_URI="mongodb://a/b"\n' })]), 'mongodb://a/b');
    assert.equal(databaseUrl([dirWith({ '.env': 'NEXT_PUBLIC_MONGODB_URI=mongodb://v1/db # old name\n' })]), 'mongodb://v1/db');
    assert.equal(databaseUrl([dirWith({ '.env': 'MONGODB_URI=mongodb://env/x', '.env.local': "MONGODB_URI='mongodb://local/x'" })]), 'mongodb://local/x');
    assert.equal(databaseUrl([dirWith({})]), '');
    process.env.MONGODB_URI = 'mongodb://from-env/x';
    assert.equal(databaseUrl([dirWith({ '.env': 'MONGODB_URI=mongodb://file/x' })]), 'mongodb://from-env/x');
  } finally { if (saved === undefined) delete process.env.MONGODB_URI; else process.env.MONGODB_URI = saved; }
});
