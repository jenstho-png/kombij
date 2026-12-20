// Zet de huidige inhoud (map inhoud/) in Sanity. Overschrijft wat er in Sanity staat!
// Draai: NEXT_PUBLIC_SANITY_PROJECT_ID=... node scripts/vullen.mjs
// De sleutel (SANITY_TOKEN, rechten Editor) mag ook door de proxy worden toegevoegd.
import { readFileSync, readdirSync } from 'node:fs';

const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
if (!project) throw new Error('Zet NEXT_PUBLIC_SANITY_PROJECT_ID');

const NAMEN = {
  home: ['Home', 1], 'wonen-met-zorg': ['Wonen met zorg', 2], 'logeren-met-zorg': ['Logeren met zorg', 3],
  dagbesteding: ['Dagbesteding', 4], zoutkamer: ['Zoutkamer', 5], 'kosten-en-financiering': ['Kosten en financiering', 6],
  'over-ons': ['Over ons', 7], geschiedenis: ['Geschiedenis', 8], contact: ['Contact', 9], 'werken-bij': ['Werken bij', 10],
  voorwaarden: ['Voorwaarden', 11], bedankt: ['Bedankt (na het contactformulier)', 12], 'niet-gevonden': ['Pagina niet gevonden', 13],
};

const docs = [];
for (const f of readdirSync('inhoud/paginas')) {
  const sleutel = f.replace('.json', '');
  const p = JSON.parse(readFileSync('inhoud/paginas/' + f, 'utf8'));
  const [naam, volgorde] = NAMEN[sleutel] ?? [p.vacature?.titel ?? sleutel, 20 + (p.vacature?.volgorde ?? 0)];
  const doc = {
    _id: 'pagina-' + sleutel.replace('vacatures--', 'vacature-'), // geen punt: dat maakt een document onzichtbaar voor de site
    _type: 'pagina',
    naam,
    volgorde,
    titel: p.titel,
    beschrijving: p.beschrijving ?? undefined,
    omhulsel: p.omhulsel,
    tussen: p.tussen,
    klasse: p.klasse,
    robots: p.robots ?? undefined,
    ogType: p.ogType ?? undefined,
    ogBeeld: p.ogBeeld ?? undefined,
    jsonld: p.jsonld ?? undefined,
    blokken: p.blokken,
    vacature: p.vacature ?? undefined,
  };
  if (p.pad !== null) doc.pad = p.pad;
  docs.push(doc);
}

const inst = JSON.parse(readFileSync('inhoud/instellingen.json', 'utf8'));
const { melding, aantalVacatures, ...rest } = inst;
void aantalVacatures;
const metSleutels = (lijst) => lijst.map((x, i) => ({ _key: 't' + i, _type: 'tijd', ...x }));
docs.push({ _id: 'instellingen', _type: 'instellingen', ...rest, openingstijden: metSleutels(rest.openingstijden) });
docs.push({ _id: 'melding', _type: 'melding', ...melding });

const antwoord = await fetch(`https://${project}.api.sanity.io/v2025-01-01/data/mutate/${dataset}?returnIds=true`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.SANITY_TOKEN || 'via-proxy'}` },
  body: JSON.stringify({ mutations: docs.map((d) => ({ createOrReplace: d })) }),
});
const tekst = await antwoord.text();
if (!antwoord.ok) throw new Error(`Sanity zegt ${antwoord.status}: ${tekst.slice(0, 500)}`);
console.log(`${docs.length} documenten in Sanity gezet.`);
