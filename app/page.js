import Home from '@/components/pages/Home';
import content from '@/content/home.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import landscapes from '@/content/landscapes.json';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('home', '/');

export default function Page() {
  return <Home content={{ ...content, nav, footer, landscapes }} />;
}
