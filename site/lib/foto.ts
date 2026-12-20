// Foto's: zolang er niets nieuws is geüpload, blijft de oorspronkelijke foto staan (met de kleine varianten voor mobiel).
import type { Veld } from './blokken.ts';

const PROJECT = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

const attrEsc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Maakt van een Sanity-verwijzing (image-abc-1200x800-webp) een adres op het beeld-CDN. */
function cdn(ref: string): { url: string; w: number; h: number } | null {
  const m = /^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/.exec(ref);
  if (!m || !PROJECT) return null;
  return { url: `https://cdn.sanity.io/images/${PROJECT}/${DATASET}/${m[1]}-${m[2]}x${m[3]}.${m[4]}`, w: +m[2], h: +m[3] };
}

export function fotoTag(v: Extract<Veld, { _type: 'fotoveld' }>): string {
  const orig = v.origineel ?? '';
  const ref = v.foto?.asset?._ref ?? v.foto?.asset?._id;
  const beeld = ref ? cdn(ref) : null;
  if (!beeld) {
    // Alleen de beschrijving kan veranderd zijn.
    return v.alt !== undefined ? orig.replace(/ alt="[^"]*"/, ` alt="${attrEsc(v.alt)}"`) : orig;
  }
  const breedtes = [480, 800, 1080, 1600, 2000].filter((b) => b < beeld.w).concat(Math.min(beeld.w, 2400));
  const src = (b: number) => `${beeld.url}?w=${b}&amp;fm=webp&amp;q=80`;
  const srcset = breedtes.map((b) => `${src(b)} ${b}w`).join(', ');
  const hs = v.foto?.hotspot;
  let tag = orig
    .replace(/ src="[^"]*"/, ` src="${src(Math.min(beeld.w, 1600))}"`)
    .replace(/ srcset="[^"]*"/, '')
    .replace(/ width="\d+"/, ` width="${beeld.w}"`)
    .replace(/ height="\d+"/, ` height="${beeld.h}"`)
    .replace(/ alt="[^"]*"/, ` alt="${attrEsc(v.alt ?? '')}"`)
    .replace(/<img /, `<img srcset="${srcset}" `);
  if (!/ sizes="/.test(tag)) tag = tag.replace(/<img /, '<img sizes="(max-width: 781px) 92vw, 100vw" ');
  if (hs) {
    const pos = `object-position:${Math.round(hs.x * 100)}% ${Math.round(hs.y * 100)}%`;
    tag = / style="/.test(tag) ? tag.replace(/object-position:[^;"]*/, pos) : tag.replace(/<img /, `<img style="${pos}" `);
  }
  return tag;
}
