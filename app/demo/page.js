import Demo from '@/components/pages/Demo';
import content from '@/content/demo.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import seo from '@/content/seo.json';

export const metadata = {
  title: seo.pages.demo.title,
  description: seo.pages.demo.description,
};

export default function Page() {
  return <Demo content={{ ...content, nav, footer }} />;
}
