import { veldTypen } from './velden';
import { pagina } from './pagina';
import { instellingen, melding } from './instellingen';

export const schemaTypes = [...veldTypen, pagina, instellingen, melding];
export const ENKEL = ['instellingen', 'melding'];
