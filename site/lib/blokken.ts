// Tekent de blokken van een pagina: het vaste sjabloon met de velden die de eigenaren in Sanity aanpassen.
import { fotoTag } from './foto.ts';

export type PtSpan = { _type: 'span'; _key?: string; text: string; marks?: string[] };
export type PtLink = { _key: string; _type: 'link'; href?: string; rel?: string; target?: string };
export type PtBlok = { _type: 'block'; _key?: string; children?: PtSpan[]; markDefs?: PtLink[] };

export type Veld =
  | { _type: 'tekstveld'; _key: string; label?: string; tekst?: PtBlok[] }
  | { _type: 'knopveld'; _key: string; label?: string; tekst?: string; link?: string }
  | { _type: 'linkveld'; _key: string; label?: string; link?: string }
  | { _type: 'fotoveld'; _key: string; label?: string; alt?: string; origineel?: string; foto?: SanityFoto | null }
  | { _type: 'lijstveld'; _key: string; label?: string; tussen?: string; items?: LijstItem[] };

export type SanityFoto = {
  asset?: { _ref?: string; _id?: string; url?: string; metadata?: { dimensions?: { width: number; height: number }; lqip?: string } };
  hotspot?: { x: number; y: number };
};
export type LijstItem = { _key: string; sjabloon: string; velden?: Veld[]; verborgen?: boolean };
export type Blok = { _type: 'sectie'; _key: string; naam?: string; sjabloon: string; velden?: Veld[]; verborgen?: boolean };

const tekstEsc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attrEsc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const MARK_TAG: Record<string, [string, string]> = {
  strong: ['<strong>', '</strong>'],
  em: ['<em>', '</em>'],
  licht: ['<span class="kbj-hl-licht">', '</span>'],
  glans: ['<span class="kbj-glanstekst">', '</span>'],
  merk: ['<span class="kbj-kombij">', '</span>'],
};

/** Portable Text naar HTML. Aangrenzende stukken met dezelfde link of opmaak worden één element. */
export function ptHtml(blokken: PtBlok[] | undefined): string {
  if (!blokken?.length) return '';
  return blokken
    .map((b) => {
      const defs = new Map((b.markDefs ?? []).map((d) => [d._key, d]));
      let uit = '';
      let open: string[] = [];
      const sluit = (tot: number) => {
        while (open.length > tot) {
          const m = open.pop()!;
          uit += defs.has(m) ? '</a>' : (MARK_TAG[m]?.[1] ?? '');
        }
      };
      for (const s of b.children ?? []) {
        const marks = (s.marks ?? []).filter((m) => defs.has(m) || MARK_TAG[m]);
        let gelijk = 0;
        while (gelijk < open.length && gelijk < marks.length && open[gelijk] === marks[gelijk]) gelijk++;
        sluit(gelijk);
        for (const m of marks.slice(gelijk)) {
          const d = defs.get(m);
          if (d) {
            uit += `<a href="${attrEsc(d.href ?? '')}"${d.rel ? ` rel="${attrEsc(d.rel)}"` : ''}${d.target ? ` target="${attrEsc(d.target)}"` : ''}>`;
          } else uit += MARK_TAG[m][0];
          open.push(m);
        }
        uit += s.text.split('\n').map(tekstEsc).join('<br/>');
      }
      sluit(0);
      return uit;
    })
    .join('<br/>');
}

function veldHtml(v: Veld, index: number): Record<string, string> {
  switch (v._type) {
    case 'tekstveld':
      return { [v._key]: ptHtml(v.tekst) };
    case 'knopveld':
      return { [v._key]: (v.tekst ?? '').split('\n').map(tekstEsc).join('<br/>'), [`${v._key}.link`]: attrEsc(v.link ?? '') };
    case 'linkveld':
      return { [`${v._key}.link`]: attrEsc(v.link ?? '') };
    case 'fotoveld':
      return { [v._key]: fotoTag(v) };
    case 'lijstveld':
      return {
        [v._key]: (v.items ?? [])
          .filter((i) => !i.verborgen)
          .map((i, n) => vul(i.sjabloon, i.velden, n))
          .join(v.tussen ?? ''),
      };
  }
  void index;
  return {};
}

/** Vult een sjabloon met de velden. */
export function vul(sjabloon: string, velden: Veld[] = [], index = 0, extra: Record<string, string> = {}): string {
  const waarden: Record<string, string> = { ...extra };
  for (const v of velden) Object.assign(waarden, veldHtml(v, index));
  return sjabloon.replace(/\{\{([a-z]\d+(?:\.link)?|vacatures)\}\}/g, (_, k: string) => waarden[k] ?? '');
}

/** extra: vaste onderdelen die uit andere gegevens komen, zoals de vacaturelijst. */
export function blokkenHtml(omhulsel: string, tussen: string, blokken: Blok[], extra: Record<string, string> = {}): string {
  const binnen = blokken.filter((b) => !b.verborgen).map((b) => vul(b.sjabloon, b.velden, 0, extra)).join(tussen);
  return omhulsel.replace('{{blokken}}', () => binnen);
}
