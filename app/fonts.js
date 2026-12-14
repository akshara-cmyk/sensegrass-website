// Self-hosted fonts with size-matched fallbacks (no layout shift when they load).
// Components use the CSS variables, e.g. font-family: var(--f-bc), sans-serif.
import localFont from 'next/font/local';

export const barlowCondensed = localFont({
  variable: '--f-bc',
  display: 'swap',
  adjustFontFallback: 'Arial',
  src: [
    { path: './fonts/barlow-condensed-latin-100-normal.woff2', weight: '100', style: 'normal' },
    { path: './fonts/barlow-condensed-latin-200-normal.woff2', weight: '200', style: 'normal' },
    { path: './fonts/barlow-condensed-latin-300-normal.woff2', weight: '300', style: 'normal' },
    { path: './fonts/barlow-condensed-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/barlow-condensed-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
});

export const barlow = localFont({
  variable: '--f-barlow',
  display: 'swap',
  adjustFontFallback: 'Arial',
  src: [
    { path: './fonts/barlow-latin-300-normal.woff2', weight: '300', style: 'normal' },
    { path: './fonts/barlow-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/barlow-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/barlow-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
});

export const archivo = localFont({
  variable: '--f-archivo',
  display: 'swap',
  adjustFontFallback: 'Arial',
  src: [{ path: './fonts/archivo-latin-standard-normal.woff2', weight: '100 900', style: 'normal' }],
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

export const inter = localFont({
  variable: '--f-inter',
  display: 'swap',
  adjustFontFallback: 'Arial',
  src: [{ path: './fonts/inter-latin-wght-normal.woff2', weight: '100 900', style: 'normal' }],
});

export const mono = localFont({
  variable: '--f-mono',
  display: 'swap',
  adjustFontFallback: false,
  preload: false,
  src: [
    { path: './fonts/jetbrains-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/jetbrains-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
});

export const fontVars = [barlowCondensed, barlow, archivo, inter, mono].map((f) => f.variable).join(' ');
