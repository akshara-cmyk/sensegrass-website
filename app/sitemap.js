import seo from '@/content/seo.json';

export const dynamic = 'force-static';

const PAGES = ['', 'platform/', 'solutions/', 'impact/', 'company/', 'investors/', 'demo/'];

export default function sitemap() {
  return PAGES.map((p) => ({ url: seo.siteUrl + '/' + p }));
}
