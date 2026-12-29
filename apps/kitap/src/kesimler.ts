// Önizleme duvarında ve aramada her bileşenin görünen yeri: kitaptaki görselinin içinden 3:2 bir kesim.
// Yeni bileşenin satırını `node scripts/kitap.ts --check` ölçüp yazar; satır buraya alınır, sayfada gözle bakılır.
// Kesim satır aralığında biter: yazı, alan ya da buton ortasından kesilmez. Kapalı duran parçanın açık hâli elle seçilir.
import { existsSync, readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { components, root, type Component } from '../../../scripts/lib/components.ts';
import { pngBox } from './png8.ts';
import { firstStory, type Tone } from './sayfalar.ts';

/**
 * Kesimin sol üst köşesi ve eni, görselin CSS pikseliyle. Boyu eninin üçte ikisidir.
 * `picture` yazmayan bileşenin kapağı kullanılır. `ground`, kesim kapaktan taşınca kalan yerin tonudur.
 */
type Row = readonly [x: number, y: number, width: number, other?: { picture?: string; ground?: Tone }];
const rows: Record<string, Row> = {
  // Yazı ve düzen
  heading: [13, -51, 286],
  text: [12, -45, 248],
  icon: [-54, -20, 204],
  stack: [12, 17, 334],
  card: [12, -5, 334],
  divider: [12, -19, 334],
  image: [12, 12, 334],
  avatar: [-54, -20, 204],
  'avatar-group': [12, -63, 332],
  badge: [-50, -28, 204],
  indicator: [-48, -18, 204],
  grid: [-121, 11, 600],
  'aspect-ratio': [-14, 12, 386],
  'scroll-area': [12, 17, 334],
  'split-view': [0, 6, 358],
  'visually-hidden': [-34, -32, 204],
  'safe-area-screen': [12, -7, 334],
  surface: [-20, 12, 398],
  logo: [-4, -20, 204],
  // Eylem
  button: [-8, -16, 204],
  'icon-button': [78, -15, 204, { picture: 'bilesen/icon-button/known-icons-yap' }],
  link: [12, -54, 279],
  chip: [-14, -20, 204],
  toolbar: [12, -46, 282],
  'swipe-actions': [12, -53, 331],
  'pull-to-refresh': [30, 22, 300, { picture: 'bilesen/pull-to-refresh/one-indicator-yap' }],
  'button-group': [0, 12, 207],
  'toggle-button': [8, -16, 204],
  'copy-button': [12, -30, 233],
  // Form
  'text-field': [12, -32, 334],
  textarea: [12, -5, 334],
  'search-field': [12, -46, 334],
  'number-input': [12, -23, 264],
  checkbox: [12, -25, 218],
  'checkbox-group': [-98, 13, 392],
  'radio-group': [-75, 16, 302],
  switch: [12, -63, 334],
  slider: [12, -53, 334],
  'segmented-control': [12, -26, 275],
  select: [-14, 23, 393, { picture: 'bilesen/select/order-yap' }],
  combobox: [12, -46, 334],
  calendar: [0, 28, 348],
  'date-picker': [12, -46, 334],
  fieldset: [-28, 15, 414],
  'file-upload': [-46, 12, 456, { picture: 'bilesen/file-upload/say-limits-yap' }],
  'password-field': [12, -46, 334],
  'pin-input': [12, 4, 240],
  'time-picker': [12, -46, 334],
  'tag-input': [12, -32, 334],
  'range-slider': [12, -52, 334],
  'language-switch': [12, -5, 214],
  'theme-switch': [12, -33, 296],
  'keyboard-aware-form': [0, -13, 357],
  'number-pad': [-107, 17, 543],
  form: [-30, 14, 418],
  'fold-card': [12, 12, 334],
  'error-summary': [12, -2, 334],
  'multi-select': [-11, 23, 386, { picture: 'bilesen/multi-select/say-limit-yap' }],
  'date-range-picker': [12, -46, 334],
  'filter-bar': [12, -32, 241],
  label: [-26, -32, 204],
  'hint-text': [12, -46, 239],
  'field-message': [14, -49, 252],
  'sound-settings': [-14, 10, 386],
  // Gezinme
  'navigation-bar': [9, -35, 345, { picture: 'bilesen/navigation-bar/same-weight-yap' }],
  'page-header': [14, -23, 216],
  tabs: [12, -19, 334],
  breadcrumbs: [-28, -22, 204],
  pagination: [77, -20, 204],
  stepper: [12, -46, 334],
  'skip-link': [-29, -13, 300, { picture: 'bilesen/skip-link/first-yap' }],
  'side-navigation': [-11, 12, 350],
  'action-bar': [9, -30, 345, { picture: 'bilesen/action-bar/keep-in-place-yap' }],
  footer: [-97, 28, 390, { ground: 'calm' }],
  // Açılır katman
  dialog: [-25, 12, 414, { picture: 'bilesen/dialog/say-what-yap' }],
  sheet: [-46, 13, 456, { picture: 'bilesen/sheet/title-says-yap' }],
  popover: [16, 0, 331, { picture: 'bilesen/popover/title-yap' }],
  'dropdown-menu': [-14, 13, 393, { picture: 'bilesen/dropdown-menu/danger-last-yap' }],
  tooltip: [57, -10, 250, { picture: 'bilesen/tooltip/not-the-name-yap' }],
  toast: [12, -42, 334],
  alert: [12, -26, 334],
  banner: [31, 30, 300, { picture: 'bilesen/banner/what-works-yap' }],
  'context-menu': [-33, 36, 354, { picture: 'bilesen/context-menu/same-order-yap' }],
  'alert-dialog': [-31, 12, 426, { picture: 'bilesen/alert-dialog/say-what-yap' }],
  'coach-mark': [17, 24, 330, { picture: 'bilesen/coach-mark/say-what-to-do-yap' }],
  // Veri ve içerik
  'list-item': [12, -60, 336],
  table: [-25, 15, 408],
  accordion: [12, 20, 334],
  'progress-bar': [12, -63, 334],
  spinner: [-54, -25, 204],
  skeleton: [12, -46, 334],
  'empty-state': [14, 38, 330],
  collapsible: [-8, -21, 204],
  carousel: [12, 12, 342],
  'description-list': [12, 28, 334],
  'audio-player': [-4, 12, 365],
  'video-player': [12, 12, 334],
  timeline: [-23, 16, 351],
  timestamp: [-18, -30, 204],
  qrcode: [-66, 21, 372],
  // Soru
  'question-header': [12, -11, 226],
  'scene-card': [12, 0, 334],
  'learning-image': [12, 12, 334],
  'process-frames': [12, 12, 334],
  'answer-option': [12, -59, 334],
  'answer-group': [12, 13, 334],
  'feedback-bar': [0, 0, 357],
  'hint-button': [7, -20, 204],
  'lesson-progress': [12, -76, 334],
  // Ses ve konuşma
  'audio-button': [-38, -4, 204],
  'speak-button': [24, 36, 310],
  waveform: [12, -23, 224],
  // Oyun
  'word-card': [-2, 12, 291],
  'flash-card': [12, -3, 334],
  'memory-tile': [10, 12, 228],
  'match-pair': [-16, 12, 389],
  'letter-tile': [-54, -16, 204],
  'spell-row': [-21, 11, 400],
  'hidden-object': [12, 12, 334],
  'game-card': [12, 9, 334],
  // Yolculuk
  'skill-progress': [0, 18, 208],
  stamp: [-31, 14, 270],
  'passport-page': [-37, 12, 432],
  'stamp-press': [43, 127, 270, { picture: 'bilesen/stamp-press/own-hand-yap' }],
  'journey-map': [-76, 12, 510],
  'city-window': [-5, 25, 368],
  'visited-days': [12, -29, 330],
  'ink-counter': [-28, -20, 204],
  'task-stars': [16, -28, 264],
  // Tofy
  'character-stage': [-11, 57, 350],
  'speech-bubble': [12, -25, 230],
  celebration: [0, 68, 357, { ground: 'brand' }],
  'screen-transition': [20, 11, 241],
  // Durum
  'loading-state': [0, 31, 357, { ground: 'calm' }],
  'offline-state': [0, 24, 357, { ground: 'notice' }],
  'day-done': [0, 56, 357, { ground: 'finale' }],
  'parent-gate': [0, -16, 363, { picture: 'bilesen/parent-gate/no-lock-yap' }],
  'app-opening': [26, 45, 312, { picture: 'bilesen/app-opening/tap-anywhere-yap' }],
  'sound-welcome': [0, 198, 357, { ground: 'welcome' }],
  // Rapor
  'report-card': [-14, 10, 386],
  'report-bars': [12, 12, 334],
  'child-row': [12, -19, 334],
  'activity-row': [12, -17, 334],
  'page-preview': [7, 12, 204],
};

const assets = `${root}kitap/.gitbook/assets/`;
const usual = ({ id, name, web }: Component) => `kapak/${id}--${firstStory(name)}-${web ? 'dar' : 'native'}`;

/** Bileşenin kartında görünen resim: kapağı, kapalı duran parçada elle seçilen açık hâli. */
export const pictureOf = (component: Component) => rows[component.id]?.[3]?.picture ?? usual(component);

export interface Crop {
  /** `.gitbook/assets` altındaki yol, uzantısız. Koyusu aynı adın sonuna `-koyu` alır. */
  picture: string;
  box: [width: number, height: number];
  /** Görselin eni ve kayması, kutunun enine göre: kutu hangi boyda olursa olsun aynı yer görünür. */
  scale: number;
  x: number;
  y: number;
  ground: Tone | undefined;
}
/** Satırı ya da görseli olmayan bileşenin kesimi yoktur. Yerinde bölümünün damgası durur. */
export function cropOf(component: Component): Crop | undefined {
  const row = rows[component.id];
  if (!row) return undefined;
  const [x, y, width, { ground } = {}] = row;
  const picture = pictureOf(component);
  if (!existsSync(`${assets}${picture}.png`)) return undefined;
  const box = pngBox(readFileSync(`${assets}${picture}.png`));
  return { picture, box, scale: box[0] / width, x: -x / width, y: -y / width, ground };
}

/** Görselde zeminden ayrılan yer, CSS pikseliyle: sol, üst, sağ, alt. Zemin köşenin rengidir. */
export function drawnIn(file: Buffer): [left: number, top: number, right: number, bottom: number] {
  const [width, height] = [file.readUInt32BE(16), file.readUInt32BE(20)];
  const at = file.indexOf('IDAT', 0, 'latin1');
  const pixels = inflateSync(file.subarray(at + 4, at + 4 + file.readUInt32BE(at - 4)));
  let [left, top, right, bottom] = [width, height, 0, 0];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      if (pixels[y * (width + 1) + 1 + x] !== pixels[1]) [left, top, right, bottom] = [Math.min(left, x), Math.min(top, y), Math.max(right, x + 1), y + 1];
  return [left / 2, top / 2, right / 2, bottom / 2];
}
/** Kapaktan ölçülen satır: parça ortada durur, küçük parça çok büyütülmez, uzun parçanın üstü görünür. */
export function measured(component: Component): string {
  const file = `${assets}${usual(component)}.png`;
  if (!existsSync(file)) return `görseli yok (${usual(component)}.png), önce çekin`;
  const [left, top, right, bottom] = drawnIn(readFileSync(file));
  const edge = 12;
  const width = Math.max(right - left + 2 * edge, 204);
  const height = (width * 2) / 3;
  const y = bottom - top + 2 * edge > height ? top - edge : (top + bottom - height) / 2;
  return `'${component.id}': [${[(left + right - width) / 2, y, width].map(Math.round).join(', ')}],`;
}
/** Duvarda ve aramada kesimi olmayan bileşenler, önerilen satırlarıyla; sonra karşılığı kalmayan satırlar. */
export const cropNotes = (all: Component[] = components): string[] => [
  ...all.filter((component) => !cropOf(component)).map((component) => `${component.name}: ${measured(component)}`),
  ...Object.keys(rows).filter((id) => !all.some((component) => component.id === id)).map((id) => `${id}: böyle bir bileşen yok, satırı silin`),
];
