import Script from 'next/script';
import seo from '@/content/seo.json';
import './globals.css';

export const metadata = {
  title: seo.pages.home.title,
  description: seo.pages.home.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@100;200;300;500;600&family=Barlow:wght@300;400;500;600&display=swap" />
      </head>
      <body>
        {children}
        {/* Lets editors finish an invite or password reset from the homepage, then sends them to /admin. */}
        <Script src="https://identity.netlify.com/v1/netlify-identity-widget.js" strategy="lazyOnload" />
        <Script id="identity-redirect" strategy="lazyOnload">{`
          if (window.netlifyIdentity) {
            window.netlifyIdentity.on('init', function (user) {
              if (!user) window.netlifyIdentity.on('login', function () { document.location.href = '/admin/'; });
            });
          }
        `}</Script>
      </body>
    </html>
  );
}
