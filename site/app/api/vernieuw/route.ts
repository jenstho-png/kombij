// Sanity roept dit aan na elke publicatie, zodat de wijziging meteen op de site staat.
// Op Vercel nodig: SANITY_REVALIDATE_SECRET (hetzelfde geheim als in de webhook bij Sanity),
// en voor nieuwe pagina's VERCEL_DEPLOY_HOOK (een Deploy Hook van het project).
import { revalidatePath } from 'next/cache';
import type { NextRequest } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

type Melding = { _type?: string; pad?: string | null };

export async function POST(req: NextRequest) {
  const geheim = process.env.SANITY_REVALIDATE_SECRET;
  if (!geheim) return new Response('Geen geheim ingesteld', { status: 500 });
  const { isValidSignature, body } = await parseBody<Melding>(req, geheim, true);
  if (!isValidSignature) return new Response('Ongeldige handtekening', { status: 401 });

  revalidatePath('/', 'layout');

  // Een pagina op een adres dat nog niet bestaat (een nieuwe vacature): dan is een nieuwe build nodig.
  let build = false;
  const hook = process.env.VERCEL_DEPLOY_HOOK;
  if (hook && body?._type === 'pagina' && typeof body.pad === 'string') {
    const adres = new URL(`/${body.pad ? body.pad + '/' : ''}`, req.nextUrl.origin);
    const bestaat = await fetch(adres, { method: 'HEAD', cache: 'no-store' }).then((r) => r.status !== 404, () => true);
    if (!bestaat) {
      await fetch(hook, { method: 'POST' });
      build = true;
    }
  }
  return Response.json({ vernieuwd: true, build });
}
