import seo from '@/content/seo.json';
import { fontVars } from './fonts';
import './globals.css';

export const metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: seo.pages.home.title,
  description: seo.pages.home.description,
  openGraph: { type: 'website', siteName: seo.siteName, images: [{ url: seo.shareImage, width: 1200, height: 630, alt: seo.siteName }] },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <head>
        {/* The full-screen SENSE GRASS intro plays once per browser session (first Home visit only). */}
        <script dangerouslySetInnerHTML={{ __html:
          "try{var k='sg-intro';if(sessionStorage.getItem(k)||location.hash)document.documentElement.classList.add('no-intro');" +
          "else if(location.pathname==='/')sessionStorage.setItem(k,'1')}catch(e){}" }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
