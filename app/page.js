import Home from '@/components/pages/Home';
import content from '@/content/home.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import landscapes from '@/content/landscapes.json';
import seo from '@/content/seo.json';

export const metadata = {
  title: seo.pages.home.title,
  description: seo.pages.home.description,
};

export default function Page() {
  return <Home content={{ ...content, nav, footer, landscapes }} />;
}
