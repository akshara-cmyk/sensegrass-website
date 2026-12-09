import Platform from '@/components/pages/Platform';
import content from '@/content/platform.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import seo from '@/content/seo.json';

export const metadata = {
  title: seo.pages.platform.title,
  description: seo.pages.platform.description,
};

export default function Page() {
  return <Platform content={{ ...content, nav, footer }} />;
}
