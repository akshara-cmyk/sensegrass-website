import Solutions from '@/components/pages/Solutions';
import content from '@/content/solutions.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import seo from '@/content/seo.json';

export const metadata = {
  title: seo.pages.solutions.title,
  description: seo.pages.solutions.description,
};

export default function Page() {
  return <Solutions content={{ ...content, nav, footer }} />;
}
