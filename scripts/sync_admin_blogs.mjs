// Fetches the blog posts published in the Sensegrass admin panel (adminfarmos) and writes them to
// content/blog-admin/*.json, which the blog pages read alongside content/blog/*.md. Runs before every build.
//
// The admin panel saves posts in its MongoDB database (collection "blogsubmissions"). A post appears on the
// website when it is published and live there (isPublished, isLiveInWeb) and its publish date has passed.
//
// Settings (environment variables, kept in the hosting settings, never in the code):
//   MONGODB_URI           database address with password. Server-side only: never give it a NEXT_PUBLIC_ name.
//                         (Docker: pass it as a build secret named mongodb_uri.)
//   ADMIN_BLOGS_FILE      optional: read posts from an exported JSON file instead of the database (for testing)
//
// Without a database address, or if the database cannot be reached, the build uses the saved copy of the admin
// panel's posts in content/blog-db/blogsubmissions.json (authors' emails removed), so the articles keep their
// full layout either way. Posts published after that copy was made still appear on the live site through
// the site's server (GET /api/blogs).
import fs from 'node:fs';
import path from 'node:path';
import { convert, isLive } from '../server/blogs.mjs';
import { databaseUrl } from '../server/dburl.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(root, 'content', 'blog-admin');
const SAVED = path.join(root, 'content', 'blog-db', 'blogsubmissions.json');
const saved = () => (fs.existsSync(SAVED) ? JSON.parse(fs.readFileSync(SAVED, 'utf8')) : []);

function secret() {
  return databaseUrl([root]);
}

async function load() {
  if (process.env.ADMIN_BLOGS_FILE) {
    return JSON.parse(fs.readFileSync(process.env.ADMIN_BLOGS_FILE, 'utf8').replace(/^\uFEFF/, ''));
  }
  const uri = secret();
  if (!uri) { console.log('admin blog sync: no database address set, using the saved copy of the admin panel\'s posts'); return saved(); }
  const { MongoClient } = await import('mongodb');
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 15000 });
  try {
    await client.connect();
    return await client.db().collection('blogsubmissions').find({ isPublished: true, isLiveInWeb: true }).sort({ publishAt: -1 }).toArray();
  } finally {
    await client.close().catch(() => {});
  }
}

// ---------- run ----------
let posts;
try {
  posts = await load();
} catch (e) {
  console.warn('admin blog sync: could not read the admin panel\'s database (' + String(e.message || e).replace(/mongodb(\+srv)?:\/\/\S+/g, '<hidden>') + '). Using the saved copy of its posts.');
  posts = saved();
}
// The database is the source; the saved copy fills in any post the database did not return.
const have = new Set(posts.map((p) => String(p.blogSlug || '')));
for (const p of saved()) if (!have.has(String(p.blogSlug || ''))) posts.push(p);

const now = Date.now();
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
let n = 0, skipped = 0;
for (const p of posts) {
  if (!isLive(p, now)) { skipped++; continue; }
  const post = convert(p);
  if (!post) { skipped++; continue; }
  fs.writeFileSync(path.join(OUT, post.slug + '.json'), JSON.stringify(post, null, 2));
  n++;
}
console.log(`admin blog sync: ${n} posts from the admin panel${skipped ? `, ${skipped} skipped (not live, scheduled, or already on the site)` : ''}`);
