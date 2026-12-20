import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

// Draait meteen bovenaan de pagina: zet de klasse voor de animaties voordat er iets getekend is.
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

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0a2444' };

export function SiteKader({ children }: { children: ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: VOORAF }} />
      <link rel="preload" href="/assets/fonts/jakarta.woff2" as="font" type="font/woff2" crossOrigin="" />
      {/* React zet deze twee in de head, in deze volgorde. */}
      <link rel="stylesheet" href="/assets/css/wp-basis.css" precedence="kbj" />
      <link rel="stylesheet" href="/assets/css/thema.css" precedence="kbj" />
      {children}
      {SCRIPTS.map((s) => (
        <script key={s} defer src={`/assets/js/${s}.min.js`} />
      ))}
    </>
  );
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteKader>{children}</SiteKader>;
}
