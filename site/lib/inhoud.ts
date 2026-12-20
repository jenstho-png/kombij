// Haalt de inhoud op uit Sanity. Is Sanity (nog) niet gekoppeld of leeg, dan komt alles uit de map inhoud/.
import { cache } from 'react';
import instellingenJson from '../inhoud/instellingen.json';
import type { Instellingen, Pagina } from './types';
import { client } from './sanity.ts';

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

const LOKAAL = [home, wonen, logeren, dagbesteding, kosten, over, geschiedenis, contact, werken, zoutkamer, bedankt, voorwaarden, vIg, vHbo, vHelpende, vNacht, nietGevonden] as unknown as Pagina[];

type Alles = { paginas: Pagina[]; instellingen: Instellingen };

const VRAAG = `{
  "paginas": *[_type == "pagina"]{ ..., "pad": coalesce(pad, null) },
  "instellingen": *[_id == "instellingen"][0],
  "melding": *[_id == "melding"][0]
}`;

/** Eén keer per verzoek alles ophalen; Next bewaart het antwoord 60 seconden of tot Sanity laat weten dat er iets is gepubliceerd. */
const alles = cache(async (): Promise<Alles> => {
  const lokaal: Alles = { paginas: LOKAAL, instellingen: instellingenJson as Instellingen };
  if (!client) return lokaal;
  try {
    const r = await client.fetch<{ paginas: Pagina[]; instellingen: Instellingen | null; melding: Instellingen['melding'] | null }>(
      VRAAG,
      {},
      { next: { revalidate: 60, tags: ['sanity'] } },
    );
    if (!r.paginas?.length || !r.instellingen) return lokaal;
    return { paginas: r.paginas, instellingen: { ...r.instellingen, melding: r.melding ?? { aan: false } } };
  } catch (e) {
    console.error('Sanity niet bereikbaar, de opgeslagen inhoud wordt gebruikt.', e);
    return lokaal;
  }
});

const zichtbaar = (p: Pagina) => !(p.vacature && (p.vacature as { gesloten?: boolean }).gesloten);
const isNietGevonden = (p: Pagina) => p.pad === null || p.pad === undefined;

export async function allePaginas(): Promise<Pagina[]> {
  return (await alles()).paginas.filter((p) => zichtbaar(p) && !isNietGevonden(p));
}

export async function instellingen(): Promise<Instellingen> {
  const { instellingen: inst } = await alles();
  const vacatures = (await allePaginas()).filter((p) => p.vacature).length;
  return { ...inst, aantalVacatures: vacatures };
}

/** Pad zonder schuine strepen aan begin en eind; '' is de startpagina. */
export async function pagina(pad: string): Promise<Pagina | null> {
  return (await allePaginas()).find((p) => p.pad === pad) ?? null;
}

export async function allePaden(): Promise<string[]> {
  return (await allePaginas()).map((p) => p.pad as string);
}

export async function nietGevondenPagina(): Promise<Pagina> {
  return (await alles()).paginas.find(isNietGevonden) ?? (nietGevonden as unknown as Pagina);
}
