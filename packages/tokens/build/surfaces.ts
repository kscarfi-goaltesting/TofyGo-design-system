// Yüzey denetimi: aynı modda iki farklı zemin birbirinden gözle ayrılır. Kontrast yazıyı korur, bu da kartın ve durumun kendisini.
import Color from 'colorjs.io';
import { rawOf } from './contrast.ts';
import { hexOf } from './css.ts';
import { colorModes, TokenError, type ColorMode, type TokenTable } from './load.ts';

/** OKLab farkı. Yan yana duran iki büyük yüzeyin arası bunun altında zor seçilir. */
export const enough = 0.03;
export const apart = (a: string, b: string): number => new Color(a).deltaE(new Color(b), 'OK');

/** Bilerek aynı renge bağlananlar. Yeni satır ancak iki ad gerçekten aynı şeyi anlatıyorsa eklenir. */
const same: { ids: string[]; modes: readonly ColorMode[]; why: string }[] = [
  { ids: ['fill.correct.subtle', 'tone.success.surface'], modes: ['light', 'light-high'], why: 'Doğru cevabın zemini başarı yüzeyidir' },
  { ids: ['fill.not-yet.subtle', 'tone.notice.surface'], modes: ['light', 'light-high'], why: '"Henüz değil" zemini uyarı yüzeyidir' },
  {
    ids: ['tone.calm.surface', 'tone.record.surface', 'tone.notice.surface', 'tone.success.surface', 'tone.play.surface'],
    modes: ['dark', 'dark-high'],
    why: 'Koyu temada tam ekran zemin tek gecedir. Tonun rengini ışıklı kart taşır',
  },
  { ids: ['fill.primary.subtle', 'fill.info.subtle'], modes: colorModes, why: 'Bilgi ayrı bir renk değildir, ana rengin açık tonudur' },
  { ids: ['fill.primary.subtle', 'fill.info.subtle', 'tone.calm.surface'], modes: ['light', 'light-high'], why: 'Açık modda ana rengin açık tonu sakin yüzeydir' },
  {
    ids: ['fill.primary.subtle', 'fill.info.subtle', 'tone.welcome.surface'],
    modes: ['dark', 'dark-high'],
    why: 'Koyu modda sakin zemin tektir',
  },
];

/** Haber kutusunda ikonun yastığı kutunun zemininden ayrılır. `neutral` yalnızca Toast'tadır. */
const boxes: Record<string, string[]> = {
  info: ['alert.fill', 'banner.fill', 'toast.fill'],
  correct: ['alert.fill', 'banner.fill', 'toast.fill'],
  'not-yet': ['alert.fill', 'banner.fill', 'toast.fill'],
  neutral: ['toast.fill'],
};

/** Duran ve basılı zeminler. */
const presses = (table: TokenTable): [string, string][] => [
  ['surface.selected', 'surface.selected-pressed'],
  // Açılır katmanda seçim `fill.secondary.default` tonundadır, pasif kontrol çukurdadır.
  ['fill.secondary.default', 'surface.layer-selected-pressed'],
  ['surface.overlay', 'surface.sunken'],
  ...table.tokens.flatMap(({ id }): [string, string][] => (/^fill\.[\w-]+\.pressed$/.test(id) ? [[id.replace(/pressed$/, 'default'), id]] : [])),
];

const surface = /^(tone\..+\.surface|fill\..+\.subtle)$/;

export interface SurfacePair {
  mode: ColorMode;
  a: string;
  b: string;
}

/** Ayrılması gereken bütün çiftler. `unused`, bilerek aynı denen ama artık ayrı duran satırlardır. */
export function surfacePairs(table: TokenTable): { pairs: SurfacePair[]; unused: string[] } {
  const surfaces = table.tokens.filter(({ id }) => surface.test(id)).map(({ id }) => id);
  const used = new Set<string>();
  const pairs: SurfacePair[] = [];
  for (const mode of colorModes) {
    surfaces.forEach((a, index) => {
      for (const b of surfaces.slice(index + 1)) {
        const rows = same.filter(({ ids, modes }) => modes.includes(mode) && ids.includes(a) && ids.includes(b));
        if (!rows.length) pairs.push({ mode, a, b });
        else if (rawOf(table, a, mode) === rawOf(table, b, mode)) for (const { why } of rows) used.add(why);
      }
    });
    // Basış, basılan şeyin kendi zemininden seçilir.
    for (const [rest, pressed] of presses(table)) pairs.push({ mode, a: rest, b: pressed });
    for (const [tone, fills] of Object.entries(boxes)) for (const fill of fills) pairs.push({ mode, a: `notice.cushion.${tone}`, b: fill });
    // Sonucun renkli kutusu koyu temada da ışıklıdır: açık temanın renkleriyle çizilir, koyu değerleri hiç görünmez.
    for (const tone of mode.startsWith('dark') ? ['info', 'danger'] : ['info', 'correct', 'not-yet', 'danger']) pairs.push({ mode, a: `notice.tint.${tone}.cushion`, b: `notice.tint.${tone}.fill` });
  }
  return { pairs, unused: same.filter(({ why }) => !used.has(why)).map(({ why }) => why) };
}

/** Birbirine çok yakın duran yüzeyler; her satır neyin değişeceğini de söyler. */
export function closeSurfaces(table: TokenTable): string[] {
  const hex = (id: string, mode: ColorMode): string => {
    const token = table.byId.get(id);
    if (!token) throw new TokenError(`Yüzey denetimi: "${id}" diye bir renk yok.`);
    return hexOf(token.values[`${mode}|child`] as Parameters<typeof hexOf>[0]);
  };
  const seen = new Map<string, string>();
  for (const { mode, a, b } of surfacePairs(table).pairs) {
    const [one, two] = [hex(a, mode), hex(b, mode)];
    const difference = apart(one, two);
    // Aynı iki ham renk birçok adla karşılaşır: bir kez söylenir.
    const key = [one, two].sort().join();
    if (difference < enough && !seen.has(key)) seen.set(key, `${mode}: ${a} ${one} (ref.${rawOf(table, a, mode)}) ile ${b} ${two} (ref.${rawOf(table, b, mode)}) arası ${difference.toFixed(3)}, en az ${enough}. Birini daha doygun, daha açık ya da başka tonda seç.`);
  }
  return [...seen.values()];
}

export function assertSurfaces(table: TokenTable): void {
  const close = closeSurfaces(table);
  if (close.length) throw new TokenError(`Yüzeyler: ${close.length} zemin çifti birbirinden seçilmiyor.\n${close.map((line) => `  ${line}`).join('\n')}`);
}
