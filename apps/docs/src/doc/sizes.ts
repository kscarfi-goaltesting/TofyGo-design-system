import type { PropApi } from '../../../../scripts/lib/api.ts';

/**
 * Boy tablosu ve token sırası. Sayı elle yazılmaz: her hücre bir token'ın değeridir.
 * Storybook sayfası, kitap ve belge denetimi aynı tabloyu okur; bu dosya bu yüzden React ve tarayıcı istemez.
 */
export interface Token { id: string; type: string; value: string | Record<string, string> }
type Audience = 'child' | 'adult';

const scale = ['xs', 'sm', 'md', 'lg', 'xl'];
/** Varsayılan, sonra küçükten büyüğe. Ölçekte olmayan parça alfabe sırasında kalır. */
const place = (part: string) => ['default', 'none', ...scale, '2xl'].indexOf(part);
/** Token'lar ölçek sırasıyla: `button.height.xs`, `sm`, `md`, `lg`, `xl`. */
export function byScale<T extends { id: string }>(tokens: readonly T[]): T[] {
  return [...tokens].sort((a, b) => {
    const [left, right] = [a.id.split('.'), b.id.split('.')];
    for (let index = 0; index < Math.max(left.length, right.length); index++) {
      const [x, y] = [left[index] ?? '', right[index] ?? ''];
      if (x === y) continue;
      const order = place(x) >= 0 && place(y) >= 0 ? place(x) - place(y) : 0;
      return order || x.localeCompare(y, 'en');
    }
    return 0;
  });
}

/** Bileşenin kendi token'larından hangisi hangi sütundur. Burada adı olmayan token (işaretin payı, halkanın kalınlığı) tabloya girmez, token listesinde kalır. */
const columns: [key: string, label: string][] = [
  ['height', 'Yükseklik'],
  ['row', 'Satır'],
  ['day', 'Gün'],
  ['key', 'Tuş'],
  ['size', 'Ölçü'],
  ['width', 'Genişlik'],
  ['max-width', 'En geniş'],
  ['column', 'Sütun'],
  ['box', 'Kutu'],
  ['circle', 'Daire'],
  ['spot', 'Yer'],
  ['track', 'Şerit'],
  ['bar', 'Çubuk'],
  ['thumb', 'Topuz'],
  ['knob', 'Topuz'],
  ['emblem', 'İz'],
  ['radius', 'Köşe'],
  ['padding', 'Yan boşluk'],
  ['padding-inline', 'Yan boşluk'],
  ['item-padding', 'Yan boşluk'],
  ['padding-block', 'Dikey boşluk'],
  ['type', 'Yazı'],
  ['title', 'Yazı'],
  ['label', 'Yazı'],
  ['icon-size', 'İkon'],
  ['tile', 'İkonun yeri'],
  ['place', 'İkonun yeri'],
  ['art', 'Çizim'],
  ['picture', 'Çizim'],
  ['gap', 'Ara'],
];
/** Boya göre değişmese de tabloda duranlar: tasarımcı köşeyi ve yazıyı her satırda arar. */
const steady = new Set(['radius', 'type', 'padding', 'icon-size']);
/** Boşluğu dört yanda aynı olan kutular. */
const boxes = new Set(['card', 'empty-state', 'file-upload', 'game-card', 'memory-tile', 'popover', 'process-frames', 'report-card', 'speech-bubble', 'word-card']);

export type Source = string | Record<string, string>;
const field = { Yükseklik: 'field.height.*', Köşe: 'field.radius.*', 'Yan boşluk': 'field.padding.*', Yazı: 'field.type.*' };
const choice = { Yükseklik: 'choice.height.*', Kutu: 'choice.box.*', Yazı: 'choice.type.*' };
const option = { 'Satır yüksekliği': 'option.height.*', 'Yan boşluk': 'option.padding.*', Yazı: 'option.type.*', Genişlik: 'menu.width.*' };
const row = { Yükseklik: 'list-item.height.*', Köşe: 'list-item.radius', 'Dikey boşluk': 'list-item.padding-block.*', Yazı: 'list-item.title.*', 'İkonun yeri': 'list-item.tile.*', Ara: 'list-item.gap.*' };
const button = { Yükseklik: 'button.height.*', Köşe: 'button.radius.*' };
const segments = { Yükseklik: 'segmented-control.height.*', Köşe: 'segmented-control.radius.*', 'Yan boşluk': 'segmented-control.padding.*', Yazı: 'segmented-control.type.*' };
/** Boyunu başka bir ailenin token'ından alan bileşenler. Adların gerçekten okunduğunu `docs-check` stilden denetler. */
export const shared: Record<string, Record<string, Source>> = {
  ActivityRow: row,
  AnswerGroup: { Yükseklik: 'answer-option.height.*', Köşe: 'answer-option.radius', 'Yan boşluk': 'answer-option.padding', Yazı: 'answer-option.type' },
  AvatarGroup: { Ölçü: 'avatar.size.*', Köşe: 'avatar.radius.*', Yazı: 'avatar.type.*', Ara: 'avatar.gap.*' },
  ButtonGroup: { 'İç köşe': 'button-group.radius', 'Bitişik ara': 'button-group.seam', 'Aralıklı ara': 'button-group.gap.*' },
  Checkbox: choice,
  CheckboxGroup: choice,
  ChildRow: row,
  Combobox: field,
  ContextMenu: option,
  CopyButton: { ...button, 'Yan boşluk': 'button.padding.*', Yazı: 'button.type.*', İkon: 'size.icon.sm' },
  DatePicker: field,
  DateRangePicker: field,
  DropdownMenu: option,
  FilterBar: field,
  Heading: { 'Dar kapta': 'type.*.narrow', 'Geniş kapta': 'type.*.wide' },
  HintButton: { ...button, 'Yan boşluk': 'button.padding.*', Yazı: 'button.type.*', İkon: 'size.icon.sm' },
  Icon: { Ölçü: 'size.icon.*' },
  IconButton: { ...button, İkon: 'size.icon.sm' },
  LanguageSwitch: segments,
  LoadingState: { Pati: { md: 'spinner.size.md', lg: 'loading-state.size' }, Yazı: { md: 'type.card.narrow', lg: 'type.title.narrow' } },
  MultiSelect: field,
  NumberInput: field,
  PageHeader: { 'Dar kapta': { md: 'type.title.narrow', lg: 'type.display.narrow' }, 'Geniş kapta': { md: 'type.title.wide', lg: 'type.display.wide' } },
  PasswordField: field,
  ProgressBar: { Yükseklik: 'progress.height.*' },
  RadioGroup: choice,
  RangeSlider: { Yükseklik: 'slider.height.*', Şerit: 'slider.track.*', Topuz: 'slider.thumb.*' },
  SearchField: field,
  Select: field,
  SoundWelcome: { Karakter: { md: 'character-stage.size.md', full: 'character-stage.size.fill' } },
  Switch: { 'Satır yüksekliği': 'choice.height.*', Genişlik: 'switch.width.*', Yükseklik: 'switch.height.*', Topuz: 'switch.knob.*', Yazı: 'choice.type.*' },
  TagInput: { Yükseklik: 'field.height.*', 'Etiketin boyu': 'tag-input.tag-height.*', Köşe: 'field.radius.*', Yazı: 'field.type.*' },
  Text: { Yazı: 'type.*' },
  TextField: field,
  Textarea: { Köşe: 'field.radius.*', 'Yan boşluk': 'field.padding.*', 'Dikey boşluk': 'textarea.padding-block.*', Yazı: 'textarea.type' },
  ThemeSwitch: segments,
  TimePicker: field,
  Timestamp: { Yazı: 'type.*' },
  ToggleButton: { ...button, 'Yan boşluk': 'button.padding.*', Yazı: 'button.type.*', İkon: 'size.icon.sm' },
  Toolbar: { ...button, Ara: 'toolbar.gap.*' },
};

/** Boyu ölçü token'ına bağlı olmayanlar. Bunların dışında boyu olan her bileşende tablo çıkar. */
export const unmeasured: Record<string, string> = {
  OfflineState: 'Boy, yerleşimi seçer: kartın içi ya da bütün ekran.',
  SceneCard: 'Boy, sahnenin ne kadarının görüneceğidir: tamamı, alçak bir şerit ya da ekranda kalan yer.',
  Sheet: 'Boy, ekranın ne kadarını kaplayacağıdır.',
  VideoPlayer: 'Boy, kabın genişliği ya da kabın tamamıdır.',
};

export interface SizeTable {
  /** `token`: sütunun token'ı, `button.height.*`. */
  columns: { label: string; token: string }[];
  rows: { size: string; defaults: Audience[]; cells: (Token | undefined)[] }[];
}

/** Bileşenin boyları: satır boy, sütun ölçü. Boyu olmayan ya da boyu token'a bağlı olmayan bileşende `null`. */
export function sizeTable(name: string, id: string, prop: PropApi | undefined, tokens: readonly Token[], audience: readonly Audience[]): SizeTable | null {
  if (!prop?.values || prop.values.length < 2) return null;
  const known = new Map(tokens.map((token) => [token.id, token]));
  const values = prop.values.map((value) => value.replace(/^'|'$/g, ''));
  const sizes = values.every((value) => scale.includes(value)) ? values.sort((a, b) => scale.indexOf(a) - scale.indexOf(b)) : values;
  const read = (source: Source, size: string) => known.get(typeof source === 'string' ? source.replace('*', size) : (source[size] ?? ''));

  const own = (key: string): Source | null => (sizes.some((size) => known.has(`${id}.${key}.${size}`)) ? `${id}.${key}.*` : steady.has(key) && known.has(`${id}.${key}`) ? `${id}.${key}` : null);
  const mine = columns.flatMap(([key, label]): [string, Source][] => {
    const source = own(key);
    // Kutunun yan boşluğu varken dikey boşluğu, öğenin yan boşluğu varken kabınki yazılmaz: yükseklik onları zaten söyler.
    if ((key === 'padding-block' && own('padding')) || (key === 'padding' && own('item-padding'))) return [];
    return source ? [[key === 'padding' && boxes.has(id) ? 'İç boşluk' : label, source]] : [];
  });
  const sources = shared[name] ? Object.entries(shared[name]) : mine.some(([, source]) => String(source).endsWith('*')) ? mine : [];
  const found = sources.filter(([, source]) => sizes.some((size) => read(source, size)));
  if (found.length === 0) return null;
  const fallback = (kind: Audience) => (prop.default?.match(new RegExp(`\\b${kind} '([^']*)'`))?.[1] ?? /(?:^|: )'(\w+)'$/.exec(prop.default ?? '')?.[1]);
  return {
    columns: found.map(([label, source]) => ({ label, token: typeof source === 'string' ? source : [...new Set(Object.values(source))].join(', ') })),
    rows: sizes.map((size) => ({ size, defaults: audience.filter((kind) => fallback(kind) === size), cells: found.map(([, source]) => read(source, size)) })),
  };
}

/** Hücrede okunan değer: `56 px`, `20 px kalın`, `Tam yuvarlak`. */
export function sizeText({ type, value }: Token): string {
  const short = (text: string) => {
    if (type !== 'typography') return text === '9999 px' ? 'Tam yuvarlak' : text;
    const [, family, weight, size] = /^(.*) (\d+), (\d+)\//.exec(text) ?? [];
    if (!size) return text;
    return `${size} px${Number(weight) >= 600 ? ' kalın' : ''}${family!.startsWith('Baloo') ? ' Baloo' : ''}`;
  };
  if (typeof value === 'string') return short(value);
  const [child, adult] = [value.child, value.adult];
  if (!child || !adult) return short(Object.values(value)[0]!);
  return child === adult ? short(child) : `${short(child)}, yetişkinde ${short(adult)}`;
}
export const defaultText = (defaults: readonly Audience[], audience: readonly Audience[]): string => (defaults.length === 0 ? '' : defaults.length === audience.length && audience.length > 1 ? 'Her ekranda' : defaults.map((kind) => ({ child: 'Çocuk', adult: 'Yetişkin' })[kind]).join(' ve '));
