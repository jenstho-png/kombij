// Kleine hulpjes voor de Studio.
import type { TextInputProps } from 'sanity';

type Pt = { children?: { text?: string }[] }[] | undefined;

export function platteTekst(pt: Pt): string {
  return (pt ?? []).map((b) => (b.children ?? []).map((c) => c.text ?? '').join('')).join(' ').replace(/\s+/g, ' ').trim();
}

/** Haalt het adres van de huidige foto uit de opgeslagen img-tag. */
function bronVan(origineel?: string): string | null {
  const m = /src="([^"]+)"/.exec(origineel ?? '');
  return m ? m[1].replace(/&amp;/g, '&') : null;
}

/** Laat in de Studio de foto zien die nu op de site staat. */
export function FotoVoorbeeld(props: TextInputProps) {
  const src = bronVan(props.value);
  if (!src) return null;
  return (
    <div style={{ display: 'grid', gap: 6 }}>
      <span style={{ fontSize: 13, color: 'var(--card-muted-fg-color)' }}>Nu op de website:</span>
      <img src={src} alt="" style={{ maxWidth: 260, maxHeight: 200, objectFit: 'cover', borderRadius: 8 }} />
    </div>
  );
}
FotoVoorbeeld.media = (origineel?: string) => {
  const src = bronVan(origineel);
  return src ? <img src={src} alt="" style={{ objectFit: 'cover', width: '100%', height: '100%' }} /> : undefined;
};
