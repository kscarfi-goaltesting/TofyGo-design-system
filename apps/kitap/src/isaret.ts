// Sayfanın işareti: kendi ikonu, markanın damga biçiminde. Bölümün ilk sayfasında Tofy durur.
// Dev pati yalnızca kapaktadır, menü ve kart pati taşımaz (karar 0019).
import { poses, stampOutline } from '@ds/art';

/** Damganın dış biçimi. Site onu maske olarak okur, kapak çizimi yolunu. */
export const stampFile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><path d="${stampOutline}"/></svg>`;

/**
 * GitBook'un ikon adı → bizim ikonumuz. Sayfa ikonunu bir kez, ön bilgisinde söyler; GitBook kendi çizimini, site bizimkini gösterir.
 * Storybook'ta eşi olan sayfanın ikonu oradaki damgayla aynıdır; ikisini `test/isaret.test.ts` karşılaştırır.
 */
const signs: Record<string, string> = {
  'align-left': 'text', 'arrow-up': 'arrow-up', ban: 'close-circle', 'bars-progress': 'fast-forward', 'book-open': 'reading', 'chalkboard-user': 'presentation', 'chart-simple': 'chart', check: 'check-circle',
  child: 'smile', 'circle-question': 'chat-question', clone: 'flashcards', 'code-branch': 'blocks', compass: 'compass', cubes: 'blocks', download: 'download', 'ear-listen': 'accessibility', 'face-smile': 'smile',
  flag: 'flag', font: 'text', gamepad: 'gamepad', 'gauge-high': 'speed', gear: 'settings', gears: 'settings', hand: 'hand', 'hand-pointer': 'hand', 'hourglass-half': 'clock', house: 'home', icons: 'star',
  image: 'paint-brush', language: 'translate', 'layer-group': 'full-screen', lightbulb: 'lightbulb', list: 'list', 'list-ol': 'checklist', microphone: 'microphone', 'mobile-screen': 'smartphone', moon: 'moon',
  music: 'music', palette: 'palette', passport: 'passport', pause: 'pause-circle', paw: 'home', pen: 'writing', 'pen-to-square': 'edit', 'people-group': 'class', 'person-running': 'shoe', 'person-walking': 'film',
  robot: 'code', route: 'my-journey', ruler: 'columns', sliders: 'tuning', stamp: 'verified', stopwatch: 'clock', table: 'table', tag: 'ticket', 'universal-access': 'accessibility', 'user-plus': 'user-plus',
  users: 'users', 'volume-high': 'listen', 'window-maximize': 'upload',
};
export function signOf(icon: string): string {
  const own = signs[icon];
  if (!own) throw new Error(`apps/kitap/src/isaret.ts: "${icon}" ikonunun bizdeki karşılığı \`signs\` içinde yok.`);
  return own;
}

/** Kapak çizimi → anlattığı sayfa. Tonu ve ikonu o sayfanın ön bilgisinden okunur: kart, menü ve sayfanın başı aynı şeyi gösterir. */
export const coverPages = new Map([
  ...['baslangic', 'temeller', 'hareket', 'bilesenler', 'ekranlar', 'metin'].map((name) => [name, `${name}/README.md`] as const),
  ['yapay-zeka', 'yapay-zeka.md'],
  ['baslangic-yeni-marka', 'baslangic/yeni-marka.md'],
  ...['ilkeler', 'renk', 'koyu-mod', 'yazi', 'bosluk', 'hareket', 'tofy', 'ikonlar', 'cizimler', 'ses', 'dil', 'erisilebilirlik', 'performans', 'tokenlar'].map((name) => [`temel-${name}`, `temeller/${name}.md`] as const),
]);

/** Menüde bölümün ikonu ilk sayfasınınkidir. İlk sayfası bölümü anlatmayan bölümün kendi ikonu vardır. */
const chapterSigns: Record<string, string> = { 'Birlikte çalışmak': 'users' };
export const chapterSign = (group: string, first: string) => chapterSigns[group] ?? first;

/** Bölümün ilk sayfasında ve kayıp sayfada Tofy'nin konuya uyan duruşu. */
const stances: Record<string, string> = {
  'baslangic/README.md': 'welcome',
  'temeller/README.md': 'reading',
  'hareket/README.md': 'new-york',
  'bilesenler/README.md': 'loading',
  'ekranlar/README.md': 'sign',
  'metin/README.md': 'writing',
  '404.md': 'offline',
};
/** Karakteri ya da bu duruşu olmayan markada Tofy'nin yerinde sayfanın damgası durur. */
export function poseOf(path: string, known: object = poses): string | undefined {
  const name = stances[path];
  return name && name in known ? name : undefined;
}
