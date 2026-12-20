import type { Metadata, Viewport } from 'next';
import { nietGevondenPagina } from '@/lib/inhoud';
import { Weergave } from '@/lib/weergave';
import { SiteKader, metadata as basis, viewport as vp } from './(site)/layout';

export const metadata: Metadata = { ...basis, title: { absolute: 'Pagina niet gevonden | KomBij' }, robots: { index: false } };
export const viewport: Viewport = vp;

export default async function NietGevonden() {
  return (
    <SiteKader>
      <Weergave p={await nietGevondenPagina()} />
    </SiteKader>
  );
}
