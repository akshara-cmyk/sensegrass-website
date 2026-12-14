import Script from 'next/script';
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
    <html lang="en" className={fontVars}>
      <body>
        {children}
        {/* Netlify Identity is only needed when an editor opens an invite or password-reset link.
            It is loaded only then, and sends the editor on to /admin after they sign in. */}
        <Script id="identity" strategy="afterInteractive">{`
          if (/(invite|recovery|confirmation|email_change)_token=/.test(location.hash)) {
            var s = document.createElement('script');
            s.src = 'https://identity.netlify.com/v1/netlify-identity-widget.js';
            s.onload = function () { window.netlifyIdentity.on('login', function () { location.href = '/admin/'; }); };
            document.head.appendChild(s);
          }
        `}</Script>
      </body>
    </html>
  );
}
