// De velden binnen een blok. De opmaak eromheen ligt vast; alleen de inhoud is aan te passen.
import { defineArrayMember, defineField, defineType } from 'sanity';
import { FotoVoorbeeld, platteTekst } from '../hulp';

const verborgenTekst = (name: string) => defineField({ name, type: 'text', hidden: true, readOnly: true });
const label = defineField({ name: 'label', type: 'string', hidden: true, readOnly: true });

/** Korte tekst met een paar opmaakknoppen: vet, schuin, accentkleur, merkletter en links. */
export const tekstMetOpmaak = defineArrayMember({
  type: 'block',
  styles: [{ title: 'Gewone tekst', value: 'normal' }],
  lists: [],
  marks: {
    decorators: [
      { title: 'Vet', value: 'strong' },
      { title: 'Schuin', value: 'em' },
      { title: 'Accentkleur', value: 'licht', icon: () => '✦' },
      { title: 'Glans', value: 'glans', icon: () => '✧' },
      { title: 'KomBij in de merkletter', value: 'merk', icon: () => 'K' },
    ],
    annotations: [
      {
        name: 'link',
        type: 'object',
        title: 'Link',
        fields: [
          defineField({
            name: 'href',
            type: 'string',
            title: 'Waar gaat de link heen?',
            description: 'Een pagina van de site zoals /contact/, of een volledig adres zoals https://...',
            validation: (r) => r.required(),
          }),
          defineField({ name: 'rel', type: 'string', hidden: true }),
          defineField({ name: 'target', type: 'string', hidden: true }),
        ],
      },
    ],
  },
});

export const tekstveld = defineType({
  name: 'tekstveld',
  title: 'Tekst',
  type: 'object',
  fields: [label, defineField({ name: 'tekst', title: 'Tekst', type: 'array', of: [tekstMetOpmaak], validation: (r) => r.max(1) })],
  preview: {
    select: { label: 'label', tekst: 'tekst' },
    prepare: ({ label, tekst }) => ({ title: platteTekst(tekst) || '(leeg)', subtitle: label }),
  },
});

const linkRegel = (r: import('sanity').StringRule) =>
  r.custom((w) => !w || /^(\/|https?:\/\/|mailto:|tel:|#)/.test(w) || 'Begin met / voor een eigen pagina, of met https://');

export const knopveld = defineType({
  name: 'knopveld',
  title: 'Knop',
  type: 'object',
  fields: [
    label,
    defineField({ name: 'tekst', title: 'Tekst op de knop', type: 'string' }),
    defineField({ name: 'link', title: 'Waar gaat de knop heen?', type: 'string', description: 'Bijvoorbeeld /contact/ of https://...', validation: linkRegel }),
  ],
  preview: {
    select: { label: 'label', tekst: 'tekst', link: 'link' },
    prepare: ({ label, tekst, link }) => ({ title: tekst || '(leeg)', subtitle: `${label} naar ${link || '?'}` }),
  },
});

export const linkveld = defineType({
  name: 'linkveld',
  title: 'Link',
  type: 'object',
  fields: [label, defineField({ name: 'link', title: 'Waar gaat de link heen?', type: 'string', validation: linkRegel })],
  preview: { select: { link: 'link' }, prepare: ({ link }) => ({ title: link, subtitle: 'Link' }) },
});

export const fotoveld = defineType({
  name: 'fotoveld',
  title: 'Foto',
  type: 'object',
  fields: [
    label,
    defineField({
      name: 'foto',
      title: 'Nieuwe foto',
      type: 'image',
      description: 'Leeg laten om de huidige foto te houden. Klik na het uploaden op de foto om aan te geven wat het belangrijkste deel is.',
      options: { hotspot: true, accept: 'image/jpeg,image/png,image/webp' },
    }),
    defineField({
      name: 'alt',
      title: 'Wat staat er op de foto?',
      type: 'string',
      description: 'Een korte zin voor mensen die de foto niet kunnen zien, en voor Google.',
    }),
    defineField({ name: 'origineel', title: 'Huidige foto', type: 'text', readOnly: true, components: { input: FotoVoorbeeld } }),
  ],
  preview: {
    select: { alt: 'alt', foto: 'foto', origineel: 'origineel' },
    prepare: ({ alt, foto, origineel }) => ({
      title: alt || 'Foto',
      subtitle: foto?.asset ? 'Nieuwe foto' : 'Foto',
      media: foto?.asset ? foto : FotoVoorbeeld.media(origineel),
    }),
  },
});

const velden = () =>
  defineField({
    name: 'velden',
    title: 'Inhoud',
    type: 'array',
    of: [{ type: 'tekstveld' }, { type: 'knopveld' }, { type: 'linkveld' }, { type: 'fotoveld' }, { type: 'lijstveld' }],
    options: { sortable: false, disableActions: ['add', 'addBefore', 'addAfter', 'duplicate', 'remove', 'copy'] },
  });

export const lijstitem = defineType({
  name: 'lijstitem',
  title: 'Onderdeel',
  type: 'object',
  fields: [
    defineField({ name: 'verborgen', title: 'Verbergen op de website', type: 'boolean', initialValue: false }),
    velden(),
    verborgenTekst('sjabloon'),
  ],
  preview: {
    select: { velden: 'velden', verborgen: 'verborgen' },
    prepare: ({ velden, verborgen }) => {
      const eerste = (velden ?? []).find((v: { _type: string }) => v._type === 'tekstveld' || v._type === 'knopveld');
      const foto = (velden ?? []).find((v: { _type: string }) => v._type === 'fotoveld');
      const titel = eerste?._type === 'tekstveld' ? platteTekst(eerste.tekst) : eerste?.tekst;
      return {
        title: (verborgen ? '(verborgen) ' : '') + (titel || foto?.alt || 'Onderdeel'),
        media: foto ? (foto.foto?.asset ? foto.foto : FotoVoorbeeld.media(foto.origineel)) : undefined,
      };
    },
  },
});

export const lijstveld = defineType({
  name: 'lijstveld',
  title: 'Lijst',
  type: 'object',
  fields: [
    label,
    defineField({
      name: 'items',
      title: 'Onderdelen',
      description: 'Sleep om de volgorde te wijzigen. Nieuw onderdeel? Kies bij een bestaand onderdeel de drie puntjes en dan Dupliceren.',
      type: 'array',
      of: [{ type: 'lijstitem' }],
      options: { disableActions: ['add', 'addBefore', 'addAfter'] },
      validation: (r) => r.min(1),
    }),
    defineField({ name: 'tussen', type: 'string', hidden: true, readOnly: true }),
  ],
  preview: {
    select: { label: 'label', items: 'items' },
    prepare: ({ label, items }) => ({ title: label || 'Lijst', subtitle: `${items?.length ?? 0} onderdelen` }),
  },
});

export const sectie = defineType({
  name: 'sectie',
  title: 'Blok',
  type: 'object',
  fields: [
    defineField({ name: 'naam', title: 'Naam van het blok', type: 'string', description: 'Alleen voor uzelf, om het blok terug te vinden.' }),
    defineField({ name: 'verborgen', title: 'Verbergen op de website', type: 'boolean', initialValue: false }),
    velden(),
    verborgenTekst('sjabloon'),
  ],
  preview: {
    select: { naam: 'naam', verborgen: 'verborgen', velden: 'velden' },
    prepare: ({ naam, verborgen, velden }) => {
      const foto = (velden ?? []).find((v: { _type: string }) => v._type === 'fotoveld');
      return {
        title: (verborgen ? '(verborgen) ' : '') + (naam || 'Blok'),
        media: foto ? (foto.foto?.asset ? foto.foto : FotoVoorbeeld.media(foto.origineel)) : undefined,
      };
    },
  },
});

export const veldTypen = [tekstveld, knopveld, linkveld, fotoveld, lijstitem, lijstveld, sectie];
