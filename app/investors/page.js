import Investors from '@/components/pages/Investors';
import content from '@/content/investors.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import seo from '@/content/seo.json';

export const metadata = {
  title: seo.pages.investors.title,
  description: seo.pages.investors.description,
};

export default function Page() {
  return <Investors content={{ ...content, nav, footer }} />;
}
