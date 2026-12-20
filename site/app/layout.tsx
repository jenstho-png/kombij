import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

const VOORAF = `(function(d,w){try{if(w.sessionStorage.getItem('kbjLogo'))d.documentElement.classList.add('kbj-logo-gezien');else w.sessionStorage.setItem('kbjLogo','1');}catch(e){}if(!w.matchMedia||w.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in w))return;d.documentElement.classList.add('kbj-js');setTimeout(function(){if(!w.kbjReveal||!w.kbjEffecten)d.documentElement.classList.remove('kbj-js');},2500);})(document,window);`;

const SCRIPTS = ['reveal', 'koptekst', 'effecten', 'bordje', 'melding', 'video-facade', 'lichtbak', 'veeg'];

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://kombijmaasbommel.nl'),
  icons: {
    icon: [
      { url: '/assets/beeld/icoon-32.png' },
      { url: '/assets/beeld/icoon.svg', type: 'image/svg+xml' },
    ],
    apple: '/assets/beeld/icoon-180.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a2444',
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="nl-NL" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: VOORAF }} />
        <link rel="preload" href="/assets/fonts/jakarta.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="stylesheet" href="/assets/css/wp-basis.css" />
        <link rel="stylesheet" href="/assets/css/thema.css" />
        {SCRIPTS.map((s) => (
          <script key={s} defer src={`/assets/js/${s}.min.js`} />
        ))}
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
