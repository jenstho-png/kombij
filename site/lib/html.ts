// Kleine hulpjes om veilig HTML te schrijven.
const TEKENS: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };

/** Maakt tekst veilig voor gebruik in HTML en in attributen. */
export const esc = (s: unknown): string => String(s ?? '').replace(/[&<>"']/g, (t) => TEKENS[t]);

/** Telefoonnummer zonder spaties, voor tel:-links. */
export const telLink = (nummer: string): string => 'tel:' + nummer.replace(/[^\d+]/g, '');

/** Telefoonnummer in internationale vorm (+31...), voor gestructureerde gegevens. */
export const telInternationaal = (nummer: string): string => {
  const kaal = nummer.replace(/[^\d+]/g, '');
  return kaal.startsWith('0') ? '+31' + kaal.slice(1) : kaal;
};

/** Schrijft "KomBij" in een tekst in de merkletter, net als op de huidige site. */
export const merk = (s: string): string => esc(s).replace(/KomBij/g, '<span class="kbj-kombij">KomBij</span>');

/** Korte, stabiele vingerafdruk van een tekst (voor de melding: nieuwe tekst = opnieuw tonen). */
export const vingerafdruk = (s: string): string => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, '0').slice(0, 10);
};
