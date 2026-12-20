// llms.txt: een korte uitleg van de site voor AI-zoekmachines, met de actuele pagina's en vacatures.
import { allePaginas, instellingen } from '@/lib/inhoud';
import { LLMS_KOP, LLMS_STAART } from '@/lib/llms-tekst';

export const revalidate = 3600;
const SITE = 'https://kombijmaasbommel.nl';

export async function GET() {
  const inst = await instellingen();
  const paginas = await allePaginas();
  const kop = LLMS_KOP.replace(/^- E-mail: .*$/m, `- E-mail: ${inst.email}`)
    .replace(/^- Telefoon: .*$/m, `- Telefoon: ${inst.telefoon}`)
    .replace(/^- Adres: .*$/m, `- Adres: ${inst.straat}, ${inst.postcode} ${inst.plaats}`);
  const naam = (p: (typeof paginas)[number]) => p.titel.split(' | ')[0].split(',')[0];
  const gewoon = paginas
    .filter((p) => !p.vacature && p.pad !== 'bedankt')
    .map((p) => `- [${(p as { naam?: string }).naam ?? naam(p)}](${SITE}/${p.pad ? p.pad + '/' : ''}): ${p.beschrijving ?? ''}`);
  const vac = paginas
    .filter((p) => p.vacature)
    .sort((a, b) => (a.vacature!.volgorde ?? 99) - (b.vacature!.volgorde ?? 99))
    .map((p) => `- [${p.vacature!.titel}](${SITE}/${p.pad}/): ${[p.vacature!.uren, p.vacature!.diensten, p.vacature!.salaris].filter(Boolean).join(', ')}`);
  const tekst = `${kop}## Pagina's\n\n${gewoon.join('\n')}\n\n## Vacatures\n\n${vac.join('\n')}\n\nAlle vacatures: ${SITE}/werken-bij/\n\n${LLMS_STAART}`;
  return new Response(tekst, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
