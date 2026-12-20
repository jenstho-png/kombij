// Verwerkt het contactformulier en stuurt het bericht door via Resend.
// Nodig op Vercel: RESEND_API_KEY, en eventueel CONTACT_ONTVANGER en CONTACT_AFZENDER.
import { instellingen } from '@/lib/inhoud';

export const runtime = 'nodejs';

// Een slot op de deur: drie berichten per kwartier per adres (per serverinstantie).
const pogingen = new Map<string, number[]>();
function teVaak(adres: string): boolean {
  const nu = Date.now();
  const recent = (pogingen.get(adres) ?? []).filter((t) => nu - t < 15 * 60 * 1000);
  recent.push(nu);
  pogingen.set(adres, recent);
  return recent.length > 3;
}

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

export async function POST(req: Request) {
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host') ?? new URL(req.url).host;
  // Relatief doorsturen: de browser blijft zo op het adres waar hij vandaan kwam.
  const terug = (pad: string) => new Response(null, { status: 303, headers: { Location: pad } });
  const fout = (reden: string) => terug(`/contact/?kbj-fout=${reden}#contact`);

  // Alleen berichten vanaf de eigen site.
  const herkomst = req.headers.get('origin');
  if (herkomst && new URL(herkomst).host !== host) return fout('velden');

  const f = await req.formData();
  const veld = (n: string) => String(f.get(n) ?? '').trim().slice(0, n === 'bericht' ? 5000 : 200);

  // Het onzichtbare veld is ingevuld: dat is geen mens. Hij krijgt gewoon het bedankje.
  if (veld('website')) return terug('/bedankt/');

  const adres = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim();
  if (adres && teVaak(adres)) return terug('/bedankt/');

  const naam = veld('naam').replace(/[\r\n<>]/g, ' ');
  const email = veld('email');
  const bericht = veld('bericht');
  if (!naam || !email || !bericht) return fout('velden');
  if (!EMAIL.test(email)) return fout('email');

  const regels = [
    ['Uw naam', naam],
    ['E-mailadres', email],
    ['Telefoonnummer', veld('telefoon')],
    ['Organisatie (als u namens een organisatie schrijft)', veld('bedrijf')],
  ].filter(([, w]) => w).map(([l, w]) => `${l}: ${w}`);
  const tekst = `${regels.join('\n')}\n\n${bericht}\n`;

  const sleutel = process.env.RESEND_API_KEY;
  if (!sleutel) {
    console.error('Contactformulier: RESEND_API_KEY ontbreekt.');
    return fout('mail');
  }
  const inst = await instellingen();
  const antwoord = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${sleutel}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_AFZENDER || 'KomBij website <website@kombijmaasbommel.nl>',
      to: [process.env.CONTACT_ONTVANGER || inst.email],
      reply_to: `${naam} <${email}>`,
      subject: `Bericht via de site: ${naam}`,
      text: tekst,
    }),
  }).catch(() => null);

  if (!antwoord || !antwoord.ok) {
    console.error('Contactformulier: versturen mislukt', antwoord?.status, await antwoord?.text().catch(() => ''));
    return fout('mail');
  }
  return terug('/bedankt/');
}
