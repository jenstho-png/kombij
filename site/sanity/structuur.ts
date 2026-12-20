import type { StructureResolver } from 'sanity/structure';
import { BellIcon } from '@sanity/icons/Bell';
import { CaseIcon } from '@sanity/icons/Case';
import { CogIcon } from '@sanity/icons/Cog';
import { DocumentsIcon } from '@sanity/icons/Documents';

export const structuur: StructureResolver = (S) =>
  S.list()
    .title('Website')
    .items([
      S.listItem()
        .title("Pagina's")
        .icon(DocumentsIcon)
        .child(
          S.documentList()
            .title("Pagina's")
            .filter('_type == "pagina" && !(pad match "vacatures/*")')
            .defaultOrdering([{ field: 'volgorde', direction: 'asc' }]),
        ),
      S.listItem()
        .title('Vacatures')
        .icon(CaseIcon)
        .child(
          S.documentList()
            .title('Vacatures')
            .filter('_type == "pagina" && pad match "vacatures/*"')
            .defaultOrdering([{ field: 'vacature.volgorde', direction: 'asc' }]),
        ),
      S.divider(),
      S.listItem()
        .title('Melding rechtsonder')
        .icon(BellIcon)
        .child(S.document().schemaType('melding').documentId('melding').title('Melding rechtsonder')),
      S.listItem()
        .title('Contact en openingstijden')
        .icon(CogIcon)
        .child(S.document().schemaType('instellingen').documentId('instellingen').title('Contact en openingstijden')),
    ]);
