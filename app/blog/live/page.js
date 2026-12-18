// Serves the addresses of blog posts published in the admin panel after the site was built
// (nginx sends /blog/<name>/ here when there is no built page for it); the post is loaded live.
import { LiveArticle } from '@/components/pages/BlogLive';
import '@/components/pages/Blog.css';
import blog from '@/content/blog.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';

export const metadata = { title: 'Blog | Sensegrass', robots: { index: false, follow: true } };

export default function Page() {
  return <LiveArticle content={{ blog, nav, footer }} />;
}
