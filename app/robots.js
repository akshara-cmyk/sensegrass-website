import seo from '@/content/seo.json';

export const dynamic = 'force-static';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: '/admin/' }, sitemap: seo.siteUrl + '/sitemap.xml' };
}
