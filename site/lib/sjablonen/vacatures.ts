import { VACATURE_ICOON } from './svg.ts';

export type VacatureKaart = {
  pad: string;
  titel: string;
  volgorde?: number;
  plaats?: string;
  uren?: string;
  diensten?: string;
  salaris?: string;
  samenvatting?: string;
};

const e = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** De lijst met vacatures op Werken bij, in dezelfde opmaak als de huidige site. */
export function vacatureLijst(lijst: VacatureKaart[]): string {
  const kaarten = [...lijst]
    .sort((a, b) => (a.volgorde ?? 99) - (b.volgorde ?? 99))
    .map((v) => {
      const labels = (['plaats', 'uren', 'diensten', 'salaris'] as const)
        .filter((k) => v[k])
        .map((k) => `<span class="kbj-vacatures__label kbj-vacatures__label--${k}">${VACATURE_ICOON[k]}${e(v[k]!)}</span>`)
        .join('');
      return `<li><a class="kbj-vacatures__link" href="/${e(v.pad)}/"><strong>${e(v.titel)}</strong><span class="kbj-vacatures__labels">${labels}</span><span class="kbj-vacatures__tekst">${e(v.samenvatting ?? '')}</span><span class="kbj-vacatures__verder">Bekijk de vacature</span></a></li>`;
    })
    .join('');
  return `<ul class="kbj-vacatures wp-block-kbj-vacatures">${kaarten}</ul>`;
}
