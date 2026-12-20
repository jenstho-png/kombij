import { defineArrayMember, defineField, defineType } from 'sanity';
import { BellIcon } from '@sanity/icons/Bell';
import { CogIcon } from '@sanity/icons/Cog';

export const instellingen = defineType({
  name: 'instellingen',
  title: 'Contact en openingstijden',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'contact', title: 'Contact', default: true },
    { name: 'tijden', title: 'Openingstijden' },
    { name: 'kopbalk', title: 'Menu en footer' },
  ],
  fields: [
    defineField({ name: 'naam', title: 'Naam', type: 'string', group: 'contact', validation: (r) => r.required() }),
    defineField({ name: 'telefoon', title: 'Telefoonnummer', type: 'string', group: 'contact', description: 'Zoals u het wilt laten zien, bijvoorbeeld 06 25 52 05 63.', validation: (r) => r.required() }),
    defineField({ name: 'email', title: 'E-mailadres', type: 'string', group: 'contact', description: 'Hier komen ook de berichten van het contactformulier binnen.', validation: (r) => r.required().email() }),
    defineField({ name: 'straat', title: 'Straat en huisnummer', type: 'string', group: 'contact' }),
    defineField({ name: 'postcode', title: 'Postcode', type: 'string', group: 'contact' }),
    defineField({ name: 'plaats', title: 'Plaats', type: 'string', group: 'contact' }),
    defineField({ name: 'instagram', title: 'Instagram', type: 'url', group: 'contact' }),
    defineField({ name: 'facebook', title: 'Facebook', type: 'url', group: 'contact' }),
    defineField({
      name: 'openingstijden',
      title: 'Openingstijden in de footer',
      type: 'array',
      group: 'tijden',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'tijd',
          fields: [
            defineField({ name: 'wat', title: 'Wat', type: 'string' }),
            defineField({ name: 'wanneer', title: 'Wanneer', type: 'string' }),
          ],
          preview: { select: { title: 'wat', subtitle: 'wanneer' } },
        }),
      ],
    }),
    defineField({
      name: 'bordje',
      title: 'Bordje open of dicht in het menu',
      type: 'object',
      group: 'tijden',
      description: 'Het bordje rechtsboven laat vanzelf zien of de dagbesteding nu open is.',
      fields: [
        defineField({ name: 'wat', title: 'Wat staat erop', type: 'string' }),
        defineField({
          name: 'dagen',
          title: 'Open op',
          type: 'array',
          of: [{ type: 'number' }],
          options: {
            list: [
              { title: 'Maandag', value: 1 },
              { title: 'Dinsdag', value: 2 },
              { title: 'Woensdag', value: 3 },
              { title: 'Donderdag', value: 4 },
              { title: 'Vrijdag', value: 5 },
              { title: 'Zaterdag', value: 6 },
              { title: 'Zondag', value: 0 },
            ],
          },
        }),
        defineField({ name: 'open', title: 'Open vanaf', type: 'string', description: 'Bijvoorbeeld 10:30', validation: (r) => r.regex(/^\d{1,2}:\d{2}$/) }),
        defineField({ name: 'dicht', title: 'Dicht om', type: 'string', description: 'Bijvoorbeeld 16:30', validation: (r) => r.regex(/^\d{1,2}:\d{2}$/) }),
      ],
    }),
    defineField({
      name: 'knopKopbalk',
      title: 'Knop rechtsboven in het menu',
      type: 'object',
      group: 'kopbalk',
      fields: [
        defineField({ name: 'tekst', title: 'Tekst', type: 'string' }),
        defineField({ name: 'link', title: 'Waar gaat de knop heen?', type: 'string' }),
      ],
    }),
    defineField({ name: 'footerZin', title: 'Zin onder het logo in de footer', type: 'string', group: 'kopbalk' }),
    defineField({
      name: 'vacaturestrook',
      title: 'Strook over werken bij KomBij, boven de footer',
      type: 'object',
      group: 'kopbalk',
      fields: [
        defineField({ name: 'kop', title: 'Kop', type: 'string' }),
        defineField({ name: 'tekst', title: 'Tekst', type: 'text', rows: 3 }),
        defineField({ name: 'knop', title: 'Tekst op de knop', type: 'string' }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Contact en openingstijden' }) },
});

export const melding = defineType({
  name: 'melding',
  title: 'Melding rechtsonder',
  type: 'document',
  icon: BellIcon,
  description: 'Een kort berichtje dat na een paar seconden rechtsonder op de site verschijnt.',
  fields: [
    defineField({ name: 'aan', title: 'Melding tonen', type: 'boolean', initialValue: false }),
    defineField({ name: 'titel', title: 'Titel', type: 'string', validation: (r) => r.max(60) }),
    defineField({ name: 'tekst', title: 'Tekst', type: 'text', rows: 3, validation: (r) => r.max(200) }),
    defineField({ name: 'knop', title: 'Tekst op de knop', type: 'string' }),
    defineField({ name: 'link', title: 'Waar gaat de knop heen?', type: 'string', description: 'Bijvoorbeeld /zoutkamer/' }),
    defineField({ name: 'seconden', title: 'Na hoeveel seconden verschijnt hij?', type: 'number', initialValue: 12, validation: (r) => r.min(3).max(120) }),
  ],
  preview: {
    select: { aan: 'aan', titel: 'titel' },
    prepare: ({ aan, titel }) => ({ title: 'Melding rechtsonder', subtitle: aan ? `Aan: ${titel ?? ''}` : 'Uit' }),
  },
});
