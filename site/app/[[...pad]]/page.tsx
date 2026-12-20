import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allePaden, pagina } from '@/lib/inhoud';
import { metaVan, Weergave } from '@/lib/weergave';

type Props = { params: Promise<{ pad?: string[] }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await allePaden()).map((p) => ({ pad: p ? p.split('/') : [] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pad } = await params;
  const p = await pagina((pad ?? []).join('/'));
  return p ? metaVan(p) : {};
}

export default async function Pagina({ params }: Props) {
  const { pad } = await params;
  const p = await pagina((pad ?? []).join('/'));
  if (!p) notFound();
  return <Weergave p={p} />;
}
