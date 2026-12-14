import Demo from '@/components/pages/Demo';
import content from '@/content/demo.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('demo', '/demo/');

export default function Page() {
  return <Demo content={{ ...content, nav, footer }} />;
}
