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
// Without either setting the step is skipped and the site builds with the posts in content/blog only.
// If the database cannot be reached the build carries on with the posts fetched last time (if any).
import fs from 'node:fs';
import path from 'node:path';
import { convert, isLive } from '../server/blogs.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(root, 'content', 'blog-admin');

function secret() {
  if (process.env.MONGODB_URI) return process.env.MONGODB_URI.trim();
  for (const f of ['/run/secrets/mongodb_uri']) if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8').trim();
  return '';
}

async function load() {
  if (process.env.ADMIN_BLOGS_FILE) {
    return JSON.parse(fs.readFileSync(process.env.ADMIN_BLOGS_FILE, 'utf8').replace(/^\uFEFF/, ''));
  }
  const uri = secret();
  if (!uri) return null;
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
  console.warn('admin blog sync: could not read the admin panel\'s database (' + String(e.message || e).replace(/mongodb(\+srv)?:\/\/\S+/g, '<hidden>') + '). Using the posts fetched last time.');
  process.exit(0);
}
if (!posts) { console.log('admin blog sync: skipped (no MONGODB_URI set)'); process.exit(0); }

const now = Date.now();
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
let n = 0, skipped = 0, missing = 0;
for (const p of posts) {
  if (!isLive(p, now)) { skipped++; continue; }
  const post = await convert(p);
  if (!post) { skipped++; continue; }
  missing += post._missingImages; delete post._missingImages;
  fs.writeFileSync(path.join(OUT, post.slug + '.json'), JSON.stringify(post, null, 2));
  n++;
}
console.log(`admin blog sync: ${n} posts from the admin panel${skipped ? `, ${skipped} skipped (not live, scheduled, or already on the site)` : ''}${missing ? `, ${missing} images left out because they did not load` : ''}`);
