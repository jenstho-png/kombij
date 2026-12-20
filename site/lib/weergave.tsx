import type { Metadata } from 'next';
import type { Pagina } from './types';
import { allePaginas, instellingen } from './inhoud';
import { paginaHtml } from './opbouw';

export function metaVan(p: Pagina): Metadata {
  const url = p.pad ? `/${p.pad}/` : '/';
  return {
    title: { absolute: p.titel },
    description: p.beschrijving,
    robots: p.robots,
    alternates: { canonical: p.pad === null ? undefined : url },
    openGraph: {
      type: (p.ogType as 'article' | 'website') || 'website',
      title: p.titel,
      description: p.beschrijving,
      url: p.pad === null ? undefined : url,
      siteName: 'KomBij Maasbommel',
      locale: 'nl_NL',
      images: p.ogBeeld ? [p.ogBeeld] : ['/assets/beeld/delen.jpg'],
    },
    twitter: { card: 'summary_large_image' },
  };
}

/** De pagina zelf. De opbouw is letterlijk die van de huidige site, zodat alle opmaak en scripts blijven werken. */
export async function Weergave({ p }: { p: Pagina }) {
  const inst = await instellingen();
  const { site, na } = paginaHtml(p, inst, await allePaginas());
  return (
    <>
      <a className="skip-link screen-reader-text" id="wp-skip-link" href="#wp--skip-link--target">
        Ga naar de content
      </a>
      <div className={`wp-site-blocks ${p.klasse}`} dangerouslySetInnerHTML={{ __html: site }} />
      {na ? <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: na }} /> : null}
      {p.jsonld ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: p.jsonld }} /> : null}
    </>
  );
}
