import type { MetadataRoute } from 'next';
import { allePaginas } from '@/lib/inhoud';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paginas = await allePaginas();
  return paginas
    .filter((p) => p.pad !== 'bedankt')
    .map((p) => ({
      url: `https://kombijmaasbommel.nl/${p.pad ? p.pad + '/' : ''}`,
      lastModified: (p as { _updatedAt?: string })._updatedAt ?? undefined,
      changeFrequency: p.vacature ? 'weekly' : 'monthly',
      priority: p.pad === '' ? 1 : p.vacature ? 0.5 : 0.8,
    }));
}
