import Impact from '@/components/pages/Impact';
import content from '@/content/impact.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import seo from '@/content/seo.json';

export const metadata = {
  title: seo.pages.impact.title,
  description: seo.pages.impact.description,
};

export default function Page() {
  return <Impact content={{ ...content, nav, footer }} />;
}
