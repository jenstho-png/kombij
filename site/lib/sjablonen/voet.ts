import type { Instellingen } from '../types';
import { esc, merk, telLink, vingerafdruk } from '../html';
import { CREAJT, FACEBOOK, ICOON_MAIL, ICOON_PIN, ICOON_TEL, INSTAGRAM, MAAS_VOET } from './svg';

export const FOOTERMENU = [
  { tekst: 'Wonen met zorg', link: '/wonen-met-zorg/' },
  { tekst: 'Logeren met zorg', link: '/logeren-met-zorg/' },
  { tekst: 'Dagbesteding', link: '/dagbesteding/' },
  { tekst: 'Kosten', link: '/kosten-en-financiering/' },
  { tekst: 'Over ons', link: '/over-ons/' },
  { tekst: 'Geschiedenis', link: '/geschiedenis/' },
  { tekst: 'Contact', link: '/contact/' },
  { tekst: 'Vacatures', link: '/werken-bij/' },
  { tekst: 'Zoutkamer', link: '/zoutkamer/' },
];

/** De contactregels met iconen. Ook gebruikt op de contactpagina. */
export function contactgegevens(inst: Instellingen): string {
  const adres = `${inst.straat} ${inst.postcode} ${inst.plaats}`;
  const kaart = 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(adres);
  const sociaal = [
    inst.instagram ? `<a aria-label="KomBij op Instagram" class="kbj-sociaal kbj-sociaal--instagram" href="${esc(inst.instagram)}" rel="me noopener" target="_blank">${INSTAGRAM}</a>` : '',
    inst.facebook ? `<a aria-label="KomBij op Facebook" class="kbj-sociaal kbj-sociaal--facebook" href="${esc(inst.facebook)}" rel="me noopener" target="_blank">${FACEBOOK}</a>` : '',
  ].join('');
  return `<div class="kbj-gegevens wp-block-kbj-contactgegevens"><ul class="kbj-gegevens__regels"><li><a class="kbj-gegevens__item" href="${telLink(inst.telefoon)}"><span aria-hidden="true" class="kbj-gegevens__icoon">${ICOON_TEL}</span><span>${esc(inst.telefoon)}</span></a></li><li><a class="kbj-gegevens__item" href="mailto:${esc(inst.email)}"><span aria-hidden="true" class="kbj-gegevens__icoon">${ICOON_MAIL}</span><span>${esc(inst.email)}</span></a></li><li><a class="kbj-gegevens__item kbj-gegevens__adres" href="${kaart}" rel="noopener" target="_blank"><span aria-hidden="true" class="kbj-gegevens__icoon">${ICOON_PIN}</span><span>${esc(inst.straat)}<br/>${esc(inst.postcode)} ${esc(inst.plaats)}</span></a></li></ul>${sociaal ? `<p class="kbj-gegevens__sociaal">${sociaal}</p>` : ''}</div>`;
}

export function voet(inst: Instellingen, metVacaturestrook: boolean): string {
  const v = inst.vacaturestrook;
  const strook = metVacaturestrook
    ? `\n<aside class="kbj-vacaturestrook wp-block-kbj-vacaturestrook"><div class="kbj-vacaturestrook__binnen"><p class="kbj-vacaturestrook__kop">${merk(v.kop)}</p><p class="kbj-vacaturestrook__tekst">${esc(v.tekst)}</p><a class="kbj-knop kbj-knop--wit" href="/werken-bij/">${esc(v.knop)}</a></div></aside>`
    : '';
  const uren = inst.openingstijden.map((t) => `<li><strong>${esc(t.wat)}</strong> ${esc(t.wanneer)}</li>`).join('\n');
  const menu = FOOTERMENU.map((l) => {
    const tekst = l.link === '/werken-bij/' && inst.aantalVacatures > 0 ? `${l.tekst} (${inst.aantalVacatures})` : l.tekst;
    return `<li><a href="${l.link}">${esc(tekst)}</a></li>`;
  }).join('');
  const jaar = new Date().getFullYear();
  return `<footer class="wp-block-template-part">
<div class="wp-block-group kbj-footer has-wit-color has-nachtblauw-background-color has-text-color has-background has-global-padding is-layout-constrained wp-container-core-group-is-layout-6743e204 wp-block-group-is-layout-constrained" style="padding-top:var(--wp--preset--spacing--40);padding-bottom:var(--wp--preset--spacing--20)">${MAAS_VOET}${strook}
<div class="wp-block-group kbj-footer__boven is-layout-flow wp-block-group-is-layout-flow">
<div class="wp-block-group kbj-footer__merk is-layout-flow wp-block-group-is-layout-flow"><div class="kbj-logo wp-block-kbj-logo" style="--kbj-logo-breedte:84px"><img alt="${esc(inst.naam)}" decoding="async" height="389" loading="lazy" src="/assets/beeld/logo-staand-wit.svg" width="233"/></div>
<p class="kbj-footer__zin wp-block-paragraph">${esc(inst.footerZin)}</p>
</div>
<div class="wp-block-group kbj-footer__gegevens is-layout-flow wp-block-group-is-layout-flow">
<h2 class="wp-block-heading has-small-font-size">Contact</h2>
${contactgegevens(inst)}</div>
<div class="wp-block-group kbj-footer__tijden is-layout-flow wp-block-group-is-layout-flow">
<h2 class="wp-block-heading has-small-font-size">Open</h2>
<ul class="wp-block-list kbj-footer__uren">
${uren}
</ul>
</div>
<div class="wp-block-group kbj-footer__nav is-layout-flow wp-block-group-is-layout-flow">
<h2 class="wp-block-heading has-small-font-size">Snel naar</h2>
<nav aria-label="Menu in de voet" class="kbj-footermenu wp-block-kbj-footermenu"><ul class="kbj-footermenu__lijst">${menu}</ul></nav></div>
</div>
<div class="wp-block-group kbj-footer__onder is-layout-flow wp-block-group-is-layout-flow"><p class="kbj-colofon wp-block-kbj-colofon"><span>© ${jaar} ${esc(inst.naam)}</span><span><a class="kbj-colofon__link" href="/voorwaarden/">Voorwaarden en reglementen</a></span></p>
<p class="kbj-credit wp-block-kbj-credit"><a class="creajt-credit" href="https://www.creajt.nl" rel="noopener" target="_blank"><span>Gerealiseerd door</span>${CREAJT}</a></p></div>
</div>
</footer>`;
}

export function melding(inst: Instellingen): string {
  const m = inst.melding;
  if (!m.aan || (!m.titel && !m.tekst)) return '';
  const sec = Math.max(3, Math.min(120, m.seconden ?? 12));
  const sleutel = vingerafdruk(`${m.titel}${m.tekst}${m.knop}${m.link}`);
  return `<aside aria-label="Melding" aria-live="polite" class="kbj-melding" data-seconden="${sec}" data-sleutel="${sleutel}" hidden=""><button aria-label="Melding sluiten" class="kbj-melding__sluit" type="button"><span aria-hidden="true">×</span></button>${m.titel ? `<p class="kbj-melding__titel">${esc(m.titel)}</p>` : ''}${m.tekst ? `<p class="kbj-melding__tekst">${esc(m.tekst)}</p>` : ''}${m.knop && m.link ? `<a class="kbj-knop kbj-melding__knop" href="${esc(m.link)}">${esc(m.knop)}</a>` : ''}</aside>`;
}
