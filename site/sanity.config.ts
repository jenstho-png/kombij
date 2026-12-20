'use client';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { nlNLLocale } from '@sanity/locale-nl-nl';
import { schemaTypes, ENKEL } from './sanity/schemas';
import { structuur } from './sanity/structuur';
import { thema } from './sanity/thema';
import { welkomTool } from './sanity/welkom';
import { Logo } from './sanity/logo';

export default defineConfig({
  name: 'kombij',
  title: 'KomBij Maasbommel',
  basePath: '/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'nog-niet-gekoppeld',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  theme: thema,
  icon: Logo,
  plugins: [structureTool({ structure: structuur, title: 'Website' }), nlNLLocale()],
  tools: (vorige) => [welkomTool, ...vorige],
  schema: {
    types: schemaTypes,
    // Instellingen en melding bestaan maar één keer: niet nieuw aan te maken.
    templates: (t) => t.filter(({ schemaType }) => !ENKEL.includes(schemaType)),
  },
  document: {
    actions: (vorige, { schemaType }) =>
      ENKEL.includes(schemaType) ? vorige.filter((a) => !['unpublish', 'delete', 'duplicate'].includes(a.action ?? '')) : vorige,
    newDocumentOptions: (vorige) => vorige.filter((o) => !ENKEL.includes(o.templateId)),
    productionUrl: async (vorige, { document }) => {
      if (document._type !== 'pagina') return vorige;
      const pad = (document as { pad?: string }).pad;
      return pad === undefined ? vorige : `${window.location.origin}/${pad ? pad + '/' : ''}`;
    },
  },
});
