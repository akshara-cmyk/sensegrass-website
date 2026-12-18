import { BlogList } from '@/components/pages/Blog';
import blog from '@/content/blog.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import { pageMetadata } from '@/lib/seo';
import { publishedPosts } from '@/lib/blog';

export const metadata = pageMetadata('blog', '/blog/');

export default function Page() {
  return <BlogList posts={publishedPosts()} content={{ blog, nav, footer }} />;
}
