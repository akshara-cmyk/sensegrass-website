import seo from '@/content/seo.json';
import { publishedPosts } from '@/lib/blog';

export const dynamic = 'force-static';

const PAGES = ['', 'platform/', 'solutions/', 'company/', 'investors/', 'demo/', 'blog/'];

export default function sitemap() {
  const posts = publishedPosts().map((p) => ({ url: `${seo.siteUrl}/blog/${p.slug}/`, lastModified: p.date || undefined }));
  return [...PAGES.map((p) => ({ url: seo.siteUrl + '/' + p })), ...posts];
}
