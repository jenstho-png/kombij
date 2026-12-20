import type { Blok } from './blokken.ts';
import type { VacatureKaart } from './sjablonen/vacatures.ts';

export type Tijd = { wat: string; wanneer: string };

export type Instellingen = {
  naam: string;
  telefoon: string;
  email: string;
  straat: string;
  postcode: string;
  plaats: string;
  instagram?: string;
  facebook?: string;
  footerZin: string;
  openingstijden: Tijd[];
  bordje: { wat: string; dagen: number[]; open: string; dicht: string };
  knopKopbalk: { tekst: string; link: string };
  vacaturestrook: { kop: string; tekst: string; knop: string };
  melding: { aan: boolean; titel?: string; tekst?: string; knop?: string; link?: string; seconden?: number };
  aantalVacatures: number;
};

export type Pagina = {
  pad: string | null;
  titel: string;
  beschrijving?: string;
  robots?: string;
  ogType?: string;
  ogBeeld?: string;
  klasse: string;
  omhulsel: string;
  tussen: string;
  blokken: Blok[];
  vacature?: Omit<VacatureKaart, 'pad'>;
  jsonld?: string | null;
};
