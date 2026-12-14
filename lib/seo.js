import seo from '@/content/seo.json';

// Per-page metadata: title, description, canonical URL and social preview (Open Graph / Twitter).
export function pageMetadata(key, path) {
  const p = seo.pages[key];
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: seo.siteName, url: path, title: p.title, description: p.description, images: [{ url: seo.shareImage, width: 1200, height: 630, alt: seo.siteName }] },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [seo.shareImage] },
  };
}
