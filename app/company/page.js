import Company from '@/components/pages/Company';
import content from '@/content/company.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import seo from '@/content/seo.json';

export const metadata = {
  title: seo.pages.company.title,
  description: seo.pages.company.description,
};

export default function Page() {
  return <Company content={{ ...content, nav, footer }} />;
}
