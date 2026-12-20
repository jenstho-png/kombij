import type { Instellingen } from '../types';
import { esc, telLink } from '../html';
import { LOGO_SVG } from './logo';
import { BEL } from './svg';

type Link = { tekst: string; link: string; kort?: string };

/** Het hoofdmenu. "kort" is de tekst in de balk, "tekst" de volledige naam. */
export const HOOFDMENU: (Link | { groep: string; links: Link[] })[] = [
  { tekst: 'Home', link: '/' },
  {
    groep: 'Aanbod',
    links: [
      { tekst: 'Wonen met zorg', link: '/wonen-met-zorg/' },
      { tekst: 'Logeren met zorg', link: '/logeren-met-zorg/' },
      { tekst: 'Dagbesteding', link: '/dagbesteding/' },
      { tekst: 'Zoutkamer', link: '/zoutkamer/' },
    ],
  },
  { tekst: 'Kosten', link: '/kosten-en-financiering/' },
  { tekst: 'Over', link: '/over-ons/' },
  { tekst: 'Contact', link: '/contact/' },
];

const DAGEN = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
const DAGEN_VOL = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];

function dagenKort(d: number[]): string {
  const r = [...d].sort();
  const aaneen = r.every((x, i) => i === 0 || x === r[i - 1] + 1);
  if (r.length > 2 && aaneen) return `${DAGEN[r[0]]} t/m ${DAGEN[r[r.length - 1]]}`.replace(/^./, (c) => c.toUpperCase());
  return r.map((x) => DAGEN[x]).join(', ').replace(/^./, (c) => c.toUpperCase());
}
function dagenVol(d: number[]): string {
  const r = [...d].sort();
  const aaneen = r.every((x, i) => i === 0 || x === r[i - 1] + 1);
  if (r.length > 2 && aaneen) return `${DAGEN_VOL[r[0]]} tot en met ${DAGEN_VOL[r[r.length - 1]]}`;
  return r.map((x) => DAGEN_VOL[x]).join(', ');
}

const pijltje =
  '<svg aria-hidden="true" focusable="false" height="10" viewBox="0 0 12 12" width="10"><path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path></svg>';

export function kopbalk(inst: Instellingen, huidig: string): string {
  const actief = (l: string) => (l === huidig ? ' aria-current="page"' : '');
  const menu = HOOFDMENU.map((item) => {
    if ('groep' in item) {
      const open = item.links.some((l) => l.link === huidig) ? ' is-actief' : '';
      const sub = item.links.map((l) => `<li><a${actief(l.link)} href="${esc(l.link)}">${esc(l.tekst)}</a></li>`).join('');
      return `<li class="kbj-menu__groep${open}"><button aria-expanded="false" class="kbj-menu__kopje" data-tekst="${esc(item.groep)}" type="button"><span>${esc(item.groep)}</span>${pijltje}</button><ul class="kbj-menu__sub">${sub}</ul></li>`;
    }
    return `<li><a${actief(item.link)} data-tekst="${esc(item.tekst)}" href="${esc(item.link)}">${esc(item.tekst)}</a></li>`;
  }).join('');

  const n = inst.aantalVacatures;
  const werk = n > 0
    ? `<a class="kbj-menu__werk" href="/werken-bij/"><span>Werken bij KomBij</span><span class="kbj-menu__teller">${n} ${n === 1 ? 'vacature' : 'vacatures'}</span></a>`
    : `<a class="kbj-menu__werk" href="/werken-bij/"><span>Werken bij KomBij</span></a>`;

  const b = inst.bordje;
  const bordje = `<div class="kbj-bordje" data-dagen="${b.dagen.join(',')}" data-dicht="${esc(b.dicht)}" data-open="${esc(b.open)}" tabindex="0"><span aria-hidden="true" class="kbj-bordje__koord kbj-bordje__koord--links"></span><span aria-hidden="true" class="kbj-bordje__koord kbj-bordje__koord--rechts"></span><p class="kbj-bordje__plaat" role="status"><span class="kbj-bordje__wat">${esc(b.wat)}</span><span class="kbj-bordje__stand" data-stand="">${esc(dagenKort(b.dagen))}</span><span class="kbj-bordje__wanneer" data-wanneer="">${esc(b.open)} tot ${esc(b.dicht)}</span></p><span class="kbj-bordje__meer" data-meer="">${esc(b.wat)} ${esc(dagenVol(b.dagen))}, van ${esc(b.open)} tot ${esc(b.dicht)}.</span></div>`;

  const tel = telLink(inst.telefoon);
  return `<header class="wp-block-template-part"><div class="kbj-header alignfull wp-block-kbj-header"><nav aria-label="Hoofdmenu" class="kbj-menu"><a class="kbj-menu__logo" href="/" rel="home">${LOGO_SVG}</a><div class="kbj-menu__snel"><a class="kbj-menu__bel-icoon" href="${tel}">${BEL}<span class="screen-reader-text">Bel ${esc(inst.telefoon)}</span></a><button aria-controls="kbj-menu-paneel" aria-expanded="false" class="kbj-menu__knop" type="button"><span aria-hidden="true" class="kbj-menu__streep"></span><span class="kbj-menu__woord">Menu</span></button></div><div class="kbj-menu__binnen" id="kbj-menu-paneel"><ul class="kbj-menu__lijst kbj-menu__lijst--hoofd">${menu}</ul>${werk}<div class="kbj-menu__rechts"><a class="kbj-menu__bel" href="${tel}">${BEL}<span>${esc(inst.telefoon)}</span></a><a class="kbj-menu__cta" href="${esc(inst.knopKopbalk.link)}">${esc(inst.knopKopbalk.tekst)}</a>${bordje}</div></div></nav></div>
</header>`;
}
