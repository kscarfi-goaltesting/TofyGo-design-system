import { kebab } from '../kebab.ts';
import { rows } from './data.ts';
import type { Links } from './links-types.ts';
import type { Box } from './place.ts';
import { ways } from './screen-ways.ts';

/** Ekranda numara alan bileşen. */
export interface ScreenPart {
  name: string;
  /** Görünen örnekleri, yukarıdan aşağıya. Üç şık varsa üç kutu. */
  boxes: Box[];
  elements: Element[];
  /** İçinde başka bir numaralı parçadan birkaç tane dizer: şıkların kabı gibi. */
  group: boolean;
  /** İçinde birkaç ayrı numaralı parça taşır: form gibi. */
  holds: boolean;
}

/** Ekranda o an ne var. Numara ne `rest`in ne de `lines`ın üstüne konur. */
export interface SeenScreen {
  parts: ScreenPart[];
  /** Numara almayan bileşenler. */
  rest: Box[];
  /** Yazı satırları. */
  lines: Box[];
}

/** Bir ekranda bundan çok numara durmaz. Soru ekranının yedi parçasına cevapla gelen çubuk da sığar. */
const most = 8;
/** Bundan küçük kutu (px) numaranın altında kaybolur. */
const least = 24;
/** Ekranı dizen ama kendisi görünmeyen bileşenler, bir de ikon: numarası içinde durduğu parçanınkiyle aynı yere düşer. */
const unseen = new Set(['AspectRatio', 'Grid', 'Icon', 'SafeAreaScreen', 'ScreenTransition', 'ScrollArea', 'SplitView', 'Stack', 'Surface', 'VisuallyHidden']);
const layers = ['product', 'composite', 'base'];
/** `plain`: yazı, kart ve resim gibi her ekranda geçen parça. Yer kalırsa numara alır. */
const kinds = rows
  .filter(({ name }) => !unseen.has(name))
  .map(({ name, group, layer }) => ({ name, plain: group === 'Yazı ve düzen', layer: layers.indexOf(layer), at: ways[name]?.at ?? `.ds-${kebab(name)}` }));

/** İçini ekranın doldurduğu kaplar: içlerindeki yazı ekranındır. */
const holders = new Set(['Accordion', 'Collapsible', 'Tabs']);

/** Parçaların birbirinden nasıl kurulduğu. */
export interface Built {
  /** Bileşen → doğrudan kurulduğu bileşenler. */
  from: ReadonlyMap<string, readonly string[]>;
  /** Yazısını kendi çizen bileşenlerin yeri. İçlerindeki başlık, yazı ve resim onların parçasıdır, ayrı numara almaz. */
  writers: string;
}
export function builtOf({ pieces }: Links): Built {
  const from = new Map(pieces.map(({ id, uses }) => [id, uses]));
  const writes = ({ name }: { name: string }) => !holders.has(name) && from.get(name)?.some((part) => part === 'Heading' || part === 'Text');
  return { from, writers: kinds.filter(writes).map(({ at }) => at).join() };
}

type View = Window & typeof globalThis;
interface Candidate { name: string; plain: boolean; layer: number; direct: boolean; area: number; top: number; found: { element: Element; box: Box }[] }

/** Başlığın ve paragrafın kutusu satırın sonuna kadar uzanır; yazının kendisi ölçülür. */
function boxOf(element: Element): DOMRect {
  if (!element.matches('h1, h2, h3, h4, h5, h6, p')) return element.getBoundingClientRect();
  const texts = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const written = element.ownerDocument.createRange();
  const first = texts.nextNode();
  if (!first) return element.getBoundingClientRect();
  written.setStart(first, 0);
  for (let text: Node | null = first; text; text = texts.nextNode()) written.setEnd(text, text.nodeValue!.length);
  return written.getBoundingClientRect();
}

/** Kutunun ekranda duran kısmı. Yarısından azı görünen parça sayılmaz. */
function shown(element: Element, { innerWidth: wide, innerHeight: tall }: View): Box | undefined {
  const { left, top, right, bottom } = boxOf(element);
  const [x, y] = [Math.max(left, 0), Math.max(top, 0)];
  const [width, height] = [Math.min(right, wide) - x, Math.min(bottom, tall) - y];
  return width >= least && height >= least && height >= Math.min(bottom - top, tall) / 2 ? { x, y, width, height } : undefined;
}

/** Gözle görülüyor mu? Boş bekleyen kap ve üstünü açık bir pencerenin örttüğü parça görünmez. */
function seen(element: Element, { x, y, width, height }: Box, view: View): boolean {
  if (![...element.childNodes].some((child) => !(child instanceof view.Element) || !child.matches('.ds-hidden'))) return false;
  if (!element.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
  let over = element.ownerDocument.elementFromPoint(x + width / 2, y + height / 2);
  if (element.contains(over)) return true;
  for (; over && !over.contains(element); over = over.parentElement) if (/sticky|fixed/.test(view.getComputedStyle(over).position)) return false;
  return true;
}

const same = (a: Box, b: Box) => Math.abs(a.x - b.x) < 2 && Math.abs(a.y - b.y) < 2 && Math.abs(a.width - b.width) < 2 && Math.abs(a.height - b.height) < 2;

/**
 * Aynı kutuda duran iki addan sırada geride kalan `one`, ekrana adını veren mi? Öbüründen kurulan özeldir: çocuk satırı bir liste satırıdır.
 * Aralarında bağ yoksa içteki seçilir, ikisi aynı öğeyse sınıfını sonradan ekleyen: damga basma bir pasaport sayfasıdır.
 */
function nearer(one: Candidate, other: Candidate, from: Built['from']): boolean {
  if (one.direct !== other.direct || one.plain !== other.plain || from.get(other.name)?.includes(one.name)) return false;
  if (from.get(one.name)?.includes(other.name)) return true;
  const [inner, outer] = [one.found[0]!.element, other.found[0]!.element];
  const place = ({ name }: Candidate) => [...inner.classList].indexOf(`ds-${kebab(name)}`);
  return inner === outer ? place(one) > place(other) : outer.contains(inner);
}

/**
 * Canlı ekranda o an görünen parçalar. Yer ekrandan ölçülür, elle yazılmaz.
 * Önce ekranın kendi kodunda geçenler gelir, en çok yer kaplayandan başlayarak. Kalan yer onların içindekilere yukarıdan aşağı verilir:
 * cevap gelince çubuk sona eklenir, öbür numaralar değişmez.
 */
function readParts(frame: HTMLIFrameElement, uses: readonly string[], { from, writers }: Built): Pick<SeenScreen, 'parts' | 'rest'> {
  const page = frame.contentDocument?.body;
  const view = frame.contentWindow as View | null;
  if (!page || !view) return { parts: [], rest: [] };
  const candidates = kinds.flatMap(({ name, plain, layer, at }): Candidate[] => {
    const direct = uses.includes(name);
    if (plain && !direct) return [];
    const found = [...page.querySelectorAll(at)].flatMap((element) => {
      if (plain && element.parentElement!.closest(writers)) return [];
      const box = shown(element, view);
      return box ? [{ element, box }] : [];
    });
    return found.length ? [{ name, plain, layer, direct, found, area: found.reduce((sum, { box }) => sum + box.width * box.height, 0), top: Math.min(...found.map(({ box }) => box.y)) }] : [];
  });
  candidates.sort((a, b) => Number(b.direct) - Number(a.direct) || Number(a.plain) - Number(b.plain) || (a.direct ? b.area - a.area : a.top - b.top) || a.layer - b.layer);

  const chosen: Candidate[] = [];
  for (const candidate of candidates) {
    const found = candidate.found.filter(({ element, box }) => seen(element, box, view));
    if (!found[0]) continue;
    const next = { ...candidate, found };
    const twin = chosen.findIndex((other) => same(other.found[0]!.box, found[0]!.box));
    if (twin < 0 && chosen.length < most) chosen.push(next);
    else if (twin >= 0 && nearer(next, chosen[twin]!, from)) chosen[twin] = next;
  }
  // Yapışkan çubuğun altına giren parça çubuğun üst kenarında biter.
  for (const bar of chosen) {
    const { element, box } = bar.found[0]!;
    if (!/sticky|fixed/.test(view.getComputedStyle(element).position)) continue;
    for (const { found } of chosen) for (const one of found) if (one.element !== element && !element.contains(one.element) && !one.element.contains(element) && one.box.y < box.y && one.box.x < box.x + box.width && box.x < one.box.x + one.box.width) one.box = { ...one.box, height: Math.min(one.box.height, box.y - one.box.y) };
  }
  const parts = chosen.map(({ name, found }) => {
    const inside = chosen.map((other) => (other.name === name ? 0 : other.found.filter(({ element }) => found[0]!.element.contains(element)).length));
    return { name, boxes: found.map(({ box }) => box), elements: found.map(({ element }) => element), group: inside.some((count) => count > 1), holds: inside.filter(Boolean).length > 1 };
  });
  return {
    // İç içe duran iki kaptan yalnızca içteki çerçevelenir.
    parts: parts.map((part) => ({ ...part, group: part.group && !parts.some((other) => other !== part && other.group && part.elements[0]!.contains(other.elements[0]!)) })),
    rest: candidates.flatMap(({ name, found }) => (chosen.some((part) => part.name === name) ? [] : found.map(({ box }) => box))),
  };
}

/** Görünen yazıların satır kutuları. */
function readLines({ body, defaultView: view }: Document): Box[] {
  const texts = body.ownerDocument.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  const written = body.ownerDocument.createRange();
  const lines: Box[] = [];
  for (let text = texts.nextNode(); text; text = texts.nextNode()) {
    if (!text.nodeValue?.trim() || text.parentElement!.closest('.ds-hidden')) continue;
    written.selectNodeContents(text);
    lines.push(...[...written.getClientRects()].filter(({ width, top, bottom }) => width > 1 && bottom > 0 && top < view!.innerHeight));
  }
  return lines;
}

const trace = (parts: readonly ScreenPart[]) => parts.map(({ name, boxes, group, holds }) => `${name}${group}${holds}${boxes.map(({ x, y, width, height }) => [x, y, width, height].map(Math.round).join()).join(';')}`).join('|');

/**
 * Ekran değiştikçe parçalarını yeniden okur. Yalnızca düzeni değiştirebilen anlarda bakar: içine bir şey girip çıkınca, kayınca, basılınca
 * ve o an süren hareketler bitince. Çizimlerin kareleri öznitelik değiştirir; onlar dinlenmez, yoksa her karede ölçülürdü.
 * `point`: farenin üstünde durduğu öğe.
 */
export function watchParts(frame: HTMLIFrameElement, uses: readonly string[], built: Built, tell: (seen: SeenScreen) => void, point: (element: Element | null) => void): () => void {
  const end = new AbortController();
  let last = '';
  let turn = 0;
  let page: Document | null = null;
  let changes: MutationObserver | undefined;

  const look = () => {
    turn = 0;
    if (end.signal.aborted || !page) return;
    const { parts, rest } = readParts(frame, uses, built);
    const now = trace(parts);
    if (now !== last) tell({ parts, rest, lines: readLines(page) });
    last = now;
    const moving = page.getAnimations().filter(({ playState, effect }) => playState === 'running' && Number.isFinite(Number(effect?.getComputedTiming().endTime)));
    if (moving.length) void Promise.allSettled(moving.map(({ finished }) => finished)).then(soon);
  };
  const soon = () => {
    if (!end.signal.aborted) turn ||= requestAnimationFrame(look);
  };
  const connect = () => {
    if (frame.contentDocument === page) return;
    page = frame.contentDocument;
    changes?.disconnect();
    if (!page?.body) return;
    changes = new MutationObserver(soon);
    changes.observe(page.body, { childList: true, subtree: true });
    const how = { capture: true, passive: true, signal: end.signal };
    page.addEventListener('scroll', soon, how);
    page.addEventListener('click', soon, how);
    page.addEventListener('pointerover', ({ target, pointerType }) => pointerType === 'mouse' && point(target as Element), how);
    page.documentElement.addEventListener('pointerleave', () => point(null), how);
    void page.fonts.ready.then(soon);
    soon();
  };
  frame.addEventListener('load', connect, { signal: end.signal });
  connect();
  return () => {
    end.abort();
    changes?.disconnect();
    cancelAnimationFrame(turn);
  };
}
