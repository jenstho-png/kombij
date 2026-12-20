import type { Metadata } from 'next';
import { nietGevondenPagina } from '@/lib/inhoud';
import { Weergave } from '@/lib/weergave';

export const metadata: Metadata = {
  title: { absolute: 'Pagina niet gevonden | KomBij' },
  robots: { index: false },
};

export default async function NietGevonden() {
  return <Weergave p={await nietGevondenPagina()} />;
}
