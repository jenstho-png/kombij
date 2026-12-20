// Zet een pagina in elkaar: kopbalk, inhoud en footer, precies zoals de huidige site.
import type { Instellingen, Pagina } from './types';
import { kopbalk } from './sjablonen/kop';
import { melding, voet } from './sjablonen/voet';
import { blokkenHtml } from './blokken.ts';
import { vacatureLijst } from './sjablonen/vacatures.ts';

const ZONDER_STROOK = new Set(['', 'werken-bij']);
// Toont na een mislukte verzending de melding boven het formulier, net als de huidige site.
const FOUTMELDING = `<script>(function(){var f=new URLSearchParams(location.search).get('kbj-fout');var t={velden:'Vul nog even uw naam, een e-mailadres en een bericht in.',email:'Dat e-mailadres klopt niet helemaal, wilt u het nog een keer proberen?',mail:'Het versturen lukte niet. Mail gerust rechtstreeks, dan komt het alsnog goed.'}[f];var v=document.querySelector('form.kbj-formulier');if(!t||!v)return;var p=document.createElement('p');p.className='kbj-formulier__fout';p.setAttribute('role','alert');p.textContent=t;v.parentNode.insertBefore(p,v);})();</script>`;
const ZONDER_MELDING = new Set(['contact', 'bedankt']);

export function paginaHtml(p: Pagina, inst: Instellingen, alle: Pagina[]): { site: string; na: string } {
  const pad = p.pad ?? '';
  const huidig = p.pad === null ? '' : pad === '' ? '/' : `/${pad}/`;
  const strook = p.pad === null || !(ZONDER_STROOK.has(pad) || pad.startsWith('vacatures/'));
  const vacatures = vacatureLijst(alle.filter((x) => x.vacature && x.pad).map((x) => ({ pad: x.pad as string, ...x.vacature! })));
  const main = blokkenHtml(p.omhulsel, p.tussen, p.blokken, { vacatures });
  const site = `${kopbalk(inst, huidig)}\n\n${main}\n\n${voet(inst, strook)}`;
  let na = ZONDER_MELDING.has(pad) ? '' : melding(inst);
  if (p.omhulsel.includes('kbj-formulier') || p.blokken.some((b) => b.sjabloon.includes('kbj-formulier'))) na += FOUTMELDING;
  return { site, na };
}
