import { defineField, defineType } from 'sanity';
import { DocumentIcon } from '@sanity/icons/Document';

const verborgen = (name: string, type = 'text') => defineField({ name, type, hidden: true, readOnly: true });

export const pagina = defineType({
  name: 'pagina',
  title: 'Pagina',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    { name: 'inhoud', title: 'Inhoud', default: true },
    { name: 'vacature', title: 'Vacature', hidden: ({ document }) => !String(document?.pad ?? '').startsWith('vacatures/') },
    { name: 'google', title: 'Google en delen' },
  ],
  fields: [
    defineField({
      name: 'naam',
      title: 'Naam',
      type: 'string',
      group: 'inhoud',
      description: 'Zo heet de pagina hier in het overzicht.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'pad',
      title: 'Adres',
      type: 'string',
      group: 'inhoud',
      description: 'Het deel achter kombijmaasbommel.nl/. Liever niet wijzigen: oude links en Google gebruiken dit adres.',
      validation: (r) =>
        r.custom(async (pad, ctx) => {
          if (pad === undefined || pad === null) return true;
          if (pad !== '' && !/^[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(pad)) return 'Alleen kleine letters, cijfers en streepjes, zoals vacatures/nieuwe-vacature';
          const id = String(ctx.document?._id ?? '').replace(/^drafts\./, '');
          const zelfde = await ctx.getClient({ apiVersion: '2025-01-01' }).fetch(
            'count(*[_type == "pagina" && pad == $pad && !(_id in [$id, "drafts." + $id])])',
            { pad, id },
          );
          return zelfde ? 'Er is al een pagina met dit adres' : true;
        }),
    }),
    defineField({
      name: 'blokken',
      title: 'Blokken op de pagina',
      description: 'Klik op een blok om de teksten en foto’s te zien. Sleep om de volgorde te wijzigen.',
      type: 'array',
      group: 'inhoud',
      of: [{ type: 'sectie' }],
      options: { disableActions: ['add', 'addBefore', 'addAfter'] },
    }),
    defineField({
      name: 'vacature',
      title: 'Gegevens voor de lijst met vacatures',
      type: 'object',
      group: 'vacature',
      hidden: ({ document }) => !String(document?.pad ?? '').startsWith('vacatures/'),
      fields: [
        defineField({ name: 'titel', title: 'Functie', type: 'string', validation: (r) => r.required() }),
        defineField({ name: 'plaats', title: 'Plaats', type: 'string', initialValue: 'Maasbommel' }),
        defineField({ name: 'uren', title: 'Uren', type: 'string', description: 'Bijvoorbeeld 24 uur per week, of In overleg' }),
        defineField({ name: 'diensten', title: 'Diensten', type: 'string', description: 'Bijvoorbeeld Dag, avond en nacht' }),
        defineField({ name: 'salaris', title: 'Salaris', type: 'string', description: 'Bijvoorbeeld CAO VVT, FWG 30' }),
        defineField({ name: 'samenvatting', title: 'Korte tekst in de lijst', type: 'text', rows: 3 }),
        defineField({ name: 'volgorde', title: 'Plaats in de lijst', type: 'number', description: '1 staat bovenaan.' }),
        defineField({
          name: 'gesloten',
          title: 'Vacature is vervuld',
          type: 'boolean',
          description: 'Aanzetten haalt de vacature uit de lijst en het menu. De pagina zelf verdwijnt ook.',
          initialValue: false,
        }),
      ],
    }),
    defineField({ name: 'titel', title: 'Titel in Google', type: 'string', group: 'google', description: 'Ongeveer 50 tot 60 tekens.', validation: (r) => r.max(70).warning('Google toont ongeveer 60 tekens') }),
    defineField({ name: 'beschrijving', title: 'Beschrijving in Google', type: 'text', rows: 3, group: 'google', validation: (r) => r.max(170).warning('Google toont ongeveer 155 tekens') }),
    defineField({ name: 'deelfoto', title: 'Foto bij delen op WhatsApp en Facebook', type: 'image', group: 'google', description: 'Leeg laten voor de standaardfoto.' }),
    verborgen('omhulsel'),
    verborgen('tussen', 'string'),
    verborgen('klasse', 'string'),
    verborgen('robots', 'string'),
    verborgen('ogType', 'string'),
    verborgen('ogBeeld', 'string'),
    verborgen('jsonld'),
    verborgen('volgorde', 'number'),
  ],
  preview: {
    select: { naam: 'naam', pad: 'pad', gesloten: 'vacature.gesloten' },
    prepare: ({ naam, pad, gesloten }) => ({ title: naam, subtitle: (gesloten ? 'Vervuld, niet zichtbaar. ' : '') + '/' + (pad ? pad + '/' : '') }),
  },
});
