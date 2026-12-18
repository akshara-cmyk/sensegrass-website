// Blog posts: one Markdown file per post in content/blog, plus the posts published in the admin panel (adminfarmos).
// Read at build time only; the finished pages are static HTML.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const DIR = path.join(process.cwd(), 'content', 'blog');
// Posts fetched from the admin panel (adminfarmos) at build time by scripts/sync_admin_blogs.mjs
const ADMIN_DIR = path.join(process.cwd(), 'content', 'blog-admin');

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
    body: content,
  };
}

function readAdmin(file) {
  return JSON.parse(fs.readFileSync(path.join(ADMIN_DIR, file), 'utf8'));
}

// Every post, hidden ones included. A post from the admin panel replaces a file in content/blog with the same
// address (the admin panel is where those posts are edited); if its own cover image did not load, the file's
// cover is kept.
export function allPosts() {
  const bySlug = new Map();
  if (fs.existsSync(DIR)) for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.md'))) { const p = read(f); bySlug.set(p.slug, p); }
  if (fs.existsSync(ADMIN_DIR)) for (const f of fs.readdirSync(ADMIN_DIR).filter((x) => x.endsWith('.json'))) {
    const a = readAdmin(f), md = bySlug.get(a.slug);
    bySlug.set(a.slug, md && a.coverIsFallback && md.cover ? { ...a, cover: md.cover, coverAlt: md.coverAlt } : a);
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
  return { ...p, html: marked.parse(p.body, { gfm: true }) };
}

export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function readingMinutes(text) {
  return Math.max(1, Math.round((text || '').split(/\s+/).filter(Boolean).length / 220));
}
