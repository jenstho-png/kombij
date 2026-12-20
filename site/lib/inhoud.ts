// Haalt de inhoud op. Zolang Sanity nog niet gekoppeld is, komt alles uit de map inhoud/.
import instellingenJson from '../inhoud/instellingen.json';
import type { Instellingen, Pagina } from './types';


import home from '../inhoud/paginas/home.json';
import wonen from '../inhoud/paginas/wonen-met-zorg.json';
import logeren from '../inhoud/paginas/logeren-met-zorg.json';
import dagbesteding from '../inhoud/paginas/dagbesteding.json';
import kosten from '../inhoud/paginas/kosten-en-financiering.json';
import over from '../inhoud/paginas/over-ons.json';
import geschiedenis from '../inhoud/paginas/geschiedenis.json';
import contact from '../inhoud/paginas/contact.json';
import werken from '../inhoud/paginas/werken-bij.json';
import zoutkamer from '../inhoud/paginas/zoutkamer.json';
import bedankt from '../inhoud/paginas/bedankt.json';
import voorwaarden from '../inhoud/paginas/voorwaarden.json';
import vIg from '../inhoud/paginas/vacatures--verzorgende-ig.json';
import vHbo from '../inhoud/paginas/vacatures--verpleegkundige-hbo.json';
import vHelpende from '../inhoud/paginas/vacatures--helpende-plus.json';
import vNacht from '../inhoud/paginas/vacatures--nachtdienst.json';
import nietGevonden from '../inhoud/paginas/niet-gevonden.json';

const ALLE: Pagina[] = [home, wonen, logeren, dagbesteding, kosten, over, geschiedenis, contact, werken, zoutkamer, bedankt, voorwaarden, vIg, vHbo, vHelpende, vNacht] as unknown as Pagina[];

export async function allePaginas(): Promise<Pagina[]> {
  return ALLE;
}

export async function instellingen(): Promise<Instellingen> {
  const inst = instellingenJson as Instellingen;
  // Het aantal vacatures volgt uit de vacatures zelf.
  return { ...inst, aantalVacatures: ALLE.filter((p) => p.vacature).length };
}

/** Pad zonder schuine strepen aan begin en eind; '' is de startpagina. */
export async function pagina(pad: string): Promise<Pagina | null> {
  return ALLE.find((p) => p.pad === pad) ?? null;
}

export async function allePaden(): Promise<string[]> {
  return ALLE.map((p) => p.pad as string);
}

export async function nietGevondenPagina(): Promise<Pagina> {
  return nietGevonden as Pagina;
}
