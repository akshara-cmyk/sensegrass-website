import Impact from '@/components/pages/Impact';
import content from '@/content/impact.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('impact', '/impact/');

export default function Page() {
  return <Impact content={{ ...content, nav, footer }} />;
}
