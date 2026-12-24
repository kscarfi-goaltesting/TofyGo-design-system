import matrix from '../../../docs/bilesen-matrisi.json' with { type: 'json' };
import { kebab } from './kebab.ts';

type Audience = 'child' | 'adult';

/** Matriste tek kitle için yazılmış bileşenler. */
const only = new Map(matrix.components.filter(({ audience }) => audience.length === 1).map(({ name, audience }) => [kebab(name), audience[0] as Audience]));

/** Tek kitle için olan bileşen, araç çubuğunda ne seçilirse seçilsin kendi kitlesinin ekranında çizilir. */
export const audienceFor = (storyId: string, asked: Audience): Audience => only.get(storyId.split('--')[0]!) ?? asked;
