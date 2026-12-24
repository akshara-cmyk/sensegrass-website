// Blog posts: one Markdown file per post in content/blog, plus the posts published in the admin panel (adminfarmos).
// Read at build time only; the finished pages are static HTML.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const DIR = path.join(process.cwd(), 'content', 'blog');
// Posts fetched from the admin panel (adminfarmos) at build time by scripts/sync_admin_blogs.mjs
const ADMIN_DIR = path.join(process.cwd(), 'content', 'blog-admin');
// Version 1's layout (sections of text beside images, captions, references) for its built-in articles.
const V1_DIR = path.join(process.cwd(), 'content', 'blog-v1');
// Replacement pictures for article sections whose picture is lost or unreachable (content/blog-images.json).
const IMAGES_FILE = path.join(process.cwd(), 'content', 'blog-images.json');

// Section n of a post gets a replacement picture: "replace" shows it instead of the original, "fallback"
// shows it only if the original does not load (for pictures that may come back when the storage answers).
function withReplacements(p) {
  if (!p.sections || !fs.existsSync(IMAGES_FILE)) return p;
  const all = JSON.parse(fs.readFileSync(IMAGES_FILE, 'utf8'));
  const mine = all[p.slug];
  if (!mine) return p;
  const sections = p.sections.map((s, i) => {
    const r = mine[String(s.n || i + 1)];
    if (!r || !r.src) return s;
    const media = { type: 'image', src: r.src, alt: r.alt || s.heading || p.title };
    const caption = r.caption || null;
    if (r.mode === 'fallback' && s.media) return { ...s, media: { ...s.media, fallback: { ...media, caption } } };
    return { ...s, media, caption };
  });
  return { ...p, sections };
}

function toIso(d) {
  if (!d) return '';
  const t = d instanceof Date ? d : new Date(d);
  return isNaN(t) ? '' : t.toISOString().slice(0, 10);
}

function read(file) {
  const slug = file.replace(/\.md$/, '');
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), 'utf8'));
  return {
    slug,
    title: data.title || slug,
    date: toIso(data.date),
    author: data.author || 'Sensegrass',
    authorAbout: data.authorAbout || '',
    authorLink: data.authorLink || '',
    authorImage: data.authorImage || '',
    category: data.category || '',
    externalUrl: data.externalUrl || '',
    summary: data.summary || '',
    cover: data.cover || '',
    coverAlt: data.coverAlt || '',
    hidden: data.hidden === true,
    // A post can carry a designed PDF (for example a year-in-review): `pdf` is its address, `pdfPages` the
    // page images shown in the article ({ src, sm, alt }), in order.
    pdf: data.pdf || '',
    pdfPages: Array.isArray(data.pdfPages) ? data.pdfPages.filter((x) => x && x.src) : [],
    keep: Array.isArray(data.keep) ? data.keep : [],
    body: content,
    ...structured(slug),
  };
}

// The version 1 layout of an article, if there is one (content/blog-v1/<slug>.json).
function structured(slug) {
  const f = path.join(V1_DIR, slug + '.json');
  if (!fs.existsSync(f)) return {};
  const p = JSON.parse(fs.readFileSync(f, 'utf8'));
  // Same template as the guest posts: headings sit with their text beside the picture.
  return { ...p, sections: (p.sections || []).map((x) => ({ ...x, headingInText: x.arrange !== 'stack' })) };
}

function readAdmin(file) {
  return JSON.parse(fs.readFileSync(path.join(ADMIN_DIR, file), 'utf8'));
}

// Every post, hidden ones included. A post from the admin panel replaces a file in content/blog with the same
// address (the admin panel is where those posts are edited). The file can keep some of its own fields with
// `keep:` (for example a cover image made for the site, or a corrected title); the admin panel's cover image
// is then still used if the site's one is missing.
export function allPosts() {
  const bySlug = new Map();
  if (fs.existsSync(DIR)) for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.md'))) { const p = read(f); bySlug.set(p.slug, p); }
  if (fs.existsSync(ADMIN_DIR)) for (const f of fs.readdirSync(ADMIN_DIR).filter((x) => x.endsWith('.json'))) {
    const a = readAdmin(f), md = bySlug.get(a.slug);
    const kept = {};
    for (const k of md?.keep || []) if (md[k]) kept[k] = md[k];
    if (kept.cover) { kept.coverAlt = md.coverAlt || a.coverAlt; kept.coverFallback = a.cover; }
    bySlug.set(a.slug, withReplacements({ ...a, ...kept }));
  }
  return [...bySlug.values()].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

// Posts shown on the website, newest first.
export function publishedPosts() {
  return allPosts().filter((p) => !p.hidden);
}

// Posts that have their own page here (not ones that only link to another website).
export function localPosts() {
  return publishedPosts().filter((p) => !p.externalUrl);
}

export function getPost(slug) {
  const p = localPosts().find((x) => x.slug === slug);
  if (!p) return null;
  return p.layout === 'sections' ? p : { ...p, html: marked.parse(p.body || '', { gfm: true }) };
}


export { formatDate, readingMinutes, postMinutes } from './blog-format';
