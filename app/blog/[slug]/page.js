import { notFound } from 'next/navigation';
import { BlogPost } from '@/components/pages/Blog';
import blog from '@/content/blog.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import seo from '@/content/seo.json';
import { publishedPosts, getPost } from '@/lib/blog';

export const dynamicParams = false;

// A static export must build at least one post page. Until the first post is published,
// build a single hidden placeholder that sends visitors back to the blog list.
const PLACEHOLDER = 'coming-soon';

export function generateStaticParams() {
  const posts = publishedPosts().map((p) => ({ slug: p.slug }));
  return posts.length ? posts : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return { title: blog.listing.title, robots: { index: false, follow: true } };
  const path = `/blog/${p.slug}/`;
  const title = `${p.title} | Sensegrass`;
  const images = [{ url: p.cover || seo.shareImage, alt: p.coverAlt || seo.siteName }];
  return {
    title,
    description: p.summary,
    alternates: { canonical: path },
    openGraph: { type: 'article', siteName: seo.siteName, url: path, title, description: p.summary, publishedTime: p.date, authors: [p.author], images },
    twitter: { card: 'summary_large_image', title, description: p.summary, images: images.map((i) => i.url) },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post && slug === PLACEHOLDER) {
    return (
      <>
        <meta httpEquiv="refresh" content="0; url=/blog/" />
        <p style={{ padding: 40, fontFamily: 'system-ui' }}><a href="/blog/">{blog.post.back}</a></p>
      </>
    );
  }
  if (!post) notFound();
  return <BlogPost post={post} content={{ blog, nav, footer }} />;
}
