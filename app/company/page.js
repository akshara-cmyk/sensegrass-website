import Company from '@/components/pages/Company';
import content from '@/content/company.json';
import nav from '@/content/nav.json';
import footer from '@/content/footer.json';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('company', '/company/');

export default function Page() {
  return <Company content={{ ...content, nav, footer }} />;
}
