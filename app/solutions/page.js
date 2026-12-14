import Solutions from '@/components/pages/Solutions';
import content from '@/content/solutions.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('solutions', '/solutions/');

export default function Page() {
  return <Solutions content={{ ...content, nav, footer }} />;
}
