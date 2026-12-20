// Draai: node --experimental-strip-types scripts/rondgang.mjs
// Controleert dat de blokken precies dezelfde HTML opleveren als de goedgekeurde site.
import { readFileSync, readdirSync } from 'node:fs';
const { blokkenHtml } = await import('../lib/blokken.ts');
const { vacatureLijst } = await import('../lib/sjablonen/vacatures.ts');
const alle = readdirSync('inhoud/paginas').map((f) => JSON.parse(readFileSync('inhoud/paginas/' + f, 'utf8')));
const vacatures = vacatureLijst(alle.filter((p) => p.vacature).map((p) => ({ pad: p.pad, ...p.vacature })));
let fout = 0;
for (const f of readdirSync('inhoud/paginas')) {
  const d = JSON.parse(readFileSync('inhoud/paginas/' + f, 'utf8'));
  const uit = blokkenHtml(d.omhulsel, d.tussen, d.blokken, { vacatures });
  const main = readFileSync('scripts/controle/' + f.replace('.json', '.html'), 'utf8');
  if (uit === main) { console.log('gelijk  ', f); continue; }
  fout++;
  let i = 0; while (uit[i] === main[i]) i++;
  console.log('VERSCHIL', f, '\n  was :', main.slice(i - 80, i + 120), '\n  nu  :', uit.slice(i - 80, i + 120));
}
process.exit(fout ? 1 : 0);
