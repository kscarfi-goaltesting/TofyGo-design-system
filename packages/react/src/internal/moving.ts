import { toStart } from './pinned.ts';
import { boxIn } from './slide.tsx';

type Box = ReturnType<typeof boxIn>;
type Boxes = Map<HTMLElement, Box>;

type MotionName = 'slide' | 'place' | 'fade' | 'close' | 'fold';

/** Token'daki süre ve eğri. Azaltılmış harekette `fade` dışındaki süreler sıfırdır: hiçbir şey yol almaz. */
function motionOf(item: Element, name: MotionName) {
  const [, time = 0, unit, easing] = /([\d.]+)(m?s) ?(.*)/.exec(getComputedStyle(item).getPropertyValue(`--ds-motion-${name}`)) ?? [];
  return { duration: +time * (unit === 's' ? 1000 : 1), easing: easing || undefined };
}
const play = (item: Element, frames: Keyframe[], name: MotionName, options?: KeyframeAnimationOptions) => item.animate(frames, { ...motionOf(item, name), ...options });

/** Öğenin geldiği ve döndüğü yer: `--_from` (`base.css`). Vermeyen öğe damga gibi küçükten oturur. */
const away = { transform: 'var(--_from, scale(var(--ds-scale-mark)))' };

/** Öğelerin kaptaki yeri. Giden görüntüler (`inert`) sayılmaz. */
const boxesOf = (root: Element, items: Iterable<Element> = root.children): Boxes =>
  new Map([...items].filter((item): item is HTMLElement => item instanceof HTMLElement && !item.inert).map((item) => [item, boxIn(root, item)]));

/** Kalanların sırası değişti mi? Araya giren ya da çıkan sırayı bozmaz, yeniden sıralanan liste bozar. */
function isShuffled(was: Boxes, now: Boxes) {
  const order = [...was.keys()].filter((item) => now.has(item));
  return [...now.keys()].filter((item) => was.has(item)).some((item, index) => item !== order[index]);
}

/**
 * Kabın önceki hâlinden şimdikine: kalan öğe eski yerinden yenisine kayar, gelen belirir. Gelen varsa `true`.
 * Kaymalar birbirine eklenir: hızlı değişen liste yarıda kesilir, zıplamaz.
 * Başkasının üstünden geçecek olan kaymaz, yeni yerinde belirir: sırası değişen liste ve alt satırdan üste çıkan etiket (`wraps`).
 * `after`: gelen, gidenin görüntüsü solduktan sonra belirir.
 */
function arrange(was: Boxes, now: Boxes, { settle, wraps, after }: { settle?: boolean; wraps?: boolean | undefined; after?: boolean } = {}) {
  let fresh = false;
  const shuffled = isShuffled(was, now);
  for (const [item, { x, y }] of now) {
    const from = was.get(item);
    if (!from) {
      fresh = true;
      play(item, [{ opacity: 0 }, {}], 'fade', after ? { delay: motionOf(item, 'close').duration, fill: 'backwards' } : {});
      if (settle) play(item, [away, {}], 'place');
    } else if (from.x === x && from.y === y) continue;
    else if (shuffled || (wraps && from.y !== y)) play(item, [{ opacity: 0 }, {}], 'fade');
    else play(item, [{ transform: `translate(${from.x - x}px, ${from.y - y}px)` }, { transform: 'none' }], 'slide', { composite: 'add' });
  }
  return fresh;
}

/**
 * Kabın boyu içindekiyle birlikte kayarak değişir. Ardından gelenler uygulamanındır, onlara hareket verilemez: yer birden açılsa
 * hepsi tek karede zıplardı. `transform` dışında oynayan tek ölçü budur; kısa sürer, yalnızca içerik değişince çalışır.
 * Dönen işlev çağrıldığı anda boyu ölçer; `now` değilse yalnızca aklında tutar.
 */
function roomOf(root: HTMLElement) {
  let height = root.offsetHeight;
  let opening: Animation | undefined;
  return (now: boolean) => {
    const running = opening?.playState === 'running';
    if (running && !now) return;
    // Yarıda değişen kap bulunduğu boydan sürer.
    const from = running ? root.offsetHeight : height;
    opening?.cancel();
    height = root.offsetHeight;
    if (now && from !== height) opening = play(root, [from, height].map((size) => ({ blockSize: `${size}px`, clipPath: 'inset(0 -100vw)' })), 'slide');
  };
}

/**
 * İki yüzü olan kart: görünen yüz kartın boyunu verir, öbürü saklı ve `inert` bekler. Kart ekrana gelince bir kez kurulur;
 * `turn`, yüzü değiştiren çizimden hemen sonra çağrılır. Kartın boyu kayar, giden yüz solar, gelen onun ardından belirir:
 * iki yazı üst üste okunmaz. Azaltılmış harekette boy birden değişir, geriye gelenin belirmesi kalır.
 */
export function folding(card: HTMLElement) {
  const root = card.parentElement!;
  const heights = () => [card.offsetHeight, root.offsetHeight] as const;
  /** Dururken ölçülür: yüz değişince eski boy artık bilinmez. */
  let still = heights();
  let edges: Animation[] = [];
  const isMoving = () => edges[0]?.playState === 'running';
  const sizes = new ResizeObserver(() => {
    if (!isMoving()) still = heights();
  });
  sizes.observe(card);
  sizes.observe(root);
  return {
    turn(gone: HTMLElement, shown: HTMLElement) {
      // Yarıda çevrilen kart bulunduğu boydan sürer.
      const [from, end] = isMoving() ? heights() : still;
      // Kart önce eski boyunda tutulur, yenisi yüzden ölçülür. Kısalan sayfa ölçü alınırken tek karede başa zıplardı.
      card.style.blockSize = `${from}px`;
      for (const own of edges) own.cancel();
      const height = shown.offsetHeight + card.offsetHeight - card.clientHeight;
      still = [height, root.offsetHeight - from + height];
      const edge = play(card, [from, height].map((size) => ({ blockSize: `${size}px`, clipPath: 'inset(0 -100vw)' })), 'fold');
      // Kabın sonu da kayar: altındaki değişince ardından gelenler zıplamaz, solan görüntü sayfanın sonundan taşmaz.
      edges = [edge, play(root, [end, still[1]].map((size) => ({ minBlockSize: `${size}px` })), 'fold')];
      card.style.blockSize = '';

      const { opacity } = getComputedStyle(gone);
      for (const face of [gone, shown]) for (const own of face.getAnimations()) own.cancel();
      const wait = motionOf(card, 'fold').duration && motionOf(gone, 'fade').duration;
      // Yarıda kesilen geliş bulunduğu yerden söner.
      if (wait) play(gone, [opacity, 0].map((seen) => ({ opacity: seen, visibility: 'visible' })), 'fade');
      play(shown, [{ opacity: 0 }, {}], 'fade', { delay: wait, fill: 'backwards' });
      // Uzun formun sonunda basılan butondan sonra kartın başı yukarıda kalmasın.
      toStart(card, edge);
    },
    end: () => sizes.disconnect(),
  };
}

/**
 * Öğenin altındaki kaç piksel kaydı? Öğe onunla birlikte açılır ve kapanır: kayan alan yazının üstünden geçmez.
 * `clip-path` bu yüzden oynar. Yalnızca çizilen kısmı değiştirir, sayfa yeniden dizilmez.
 */
function pathUnder({ x, y, width, height }: Box, was: Boxes, now: Boxes) {
  let [nearest, path] = [Infinity, 0];
  for (const [item, box] of now) {
    const from = was.get(item);
    if (!from || from.x !== box.x || box.x >= x + width || box.x + box.width <= x) continue;
    const top = Math.max(from.y, box.y);
    if (top >= y + height && top < nearest) [nearest, path] = [top, Math.abs(from.y - box.y)];
  }
  return path;
}
const covered = (path: number) => ({ clipPath: `inset(0 -100vw ${path}px)` });

/** Gidenin görüntüsü: yerini hemen boşaltır, geldiği yoldan döner ve kalkar. Basılmaz, odaklanmaz, okunmaz. */
function leave(item: HTMLElement, parent: Element, root: Element, { x, y, width, height }: Box, path: number) {
  item.inert = true;
  item.ariaHidden = 'true';
  // Ölçü tam sayıya yuvarlanır; bir piksel pay olmazsa son harf alt satıra iner. Pay kabı aşmaz: sayfa yana kayardı.
  Object.assign(item.style, { position: 'absolute', margin: 0, opacity: 0, width: `${Math.max(width, Math.min(width + 1, root.clientWidth - x))}px`, height: `${height}px` });
  parent.append(item);
  // Sayfaya yeniden konan öğenin geliş hareketi baştan başlar; giderken bir daha gelmesin.
  for (const own of item.getAnimations({ subtree: true })) own.cancel();
  const at = boxIn(root, item);
  item.style.translate = `${x - at.x}px ${y - at.y}px`;
  if (path) play(item, [covered(0), covered(path)], 'slide');
  play(item, [{ opacity: 1 }, away], 'close').onfinish = () => item.remove();
}

/**
 * İçindekiler değişen, konumlu (`position: relative`) kabın `ref`i. Bileşenin dışında bir kez kurulur: `const rows = moving('.ds-table__row')`.
 *
 *   gelen    yerine oturur
 *   kalan    eski yerinden yenisine kayar
 *   giden    yerini hemen boşaltır, görüntüsü geldiği yoldan döner
 *
 * Kapla birlikte gelen öğe oynamaz.
 *
 *   opens    kabın boyu da kayarak değişir: ardından gelenler zıplamaz
 *   wraps    öğeler satır satır dizilir: satırı değişen öğe öbürlerinin üstünden geçmez, yeni yerinde belirir
 */
export const moving = (items: string, { opens, wraps }: { opens?: boolean; wraps?: boolean } = {}) => (root: HTMLElement | null) => {
  // Hareketi bilmeyen test ortamında liste yine çalışır.
  if (!root?.animate) return;
  const measure = () => boxesOf(root, root.querySelectorAll(items));
  let last = measure();
  const room = opens && roomOf(root);
  // React Aria listesi içindekileri ikinci çizimde koyar: ilk kareden önce gelen, kapla birlikte gelmiştir.
  let isNew = true;
  const first = requestAnimationFrame(() => (isNew = false));
  const changes = new MutationObserver((records) => {
    if (isNew) return seen();
    const now = measure();
    // Yerine yenisi gelen öğenin görüntüsü kalmaz: iki yazı üst üste okunmasın. Tablo satırı da tek başına çizilemez.
    for (const { target, removedNodes } of arrange(last, now, { settle: true, wraps }) ? [] : records)
      for (const node of removedNodes)
        for (const [item, box] of last) if (!now.has(item) && node.contains(item) && !item.matches(`tr, :is(${items}) *`)) leave(item, target as Element, root, box, pathUnder(box, last, now));
    if (room) room(true);
    changes.takeRecords();
    last = now;
  });
  changes.observe(root, { childList: true, subtree: true });
  // Kap daralınca kayılmaz: yeni yerler yalnızca ölçülür.
  const seen = () => {
    last = measure();
    if (room) room(false);
  };
  const sizes = new ResizeObserver(seen);
  sizes.observe(root);
  // Geç gelen yazı tipi de yerleri değiştirir, kabın boyu aynı kalsa bile.
  const { fonts } = root.ownerDocument;
  fonts?.addEventListener('loadingdone', seen);
  return () => {
    cancelAnimationFrame(first);
    fonts?.removeEventListener('loadingdone', seen);
    changes.disconnect();
    sizes.disconnect();
  };
};

/** Bu çizimde gidenler ve kaplarının önceki hâli. Kap bir kez ölçülür: birlikte giden iki öğe, kalanı iki kez kaydırmaz. */
const parting = new Map<Element, { was: Boxes; gone: Map<HTMLElement, boolean> }>();

const part = (over: boolean, after = false) => (item: HTMLElement | null) => {
  if (!item?.animate) return;
  return () => {
    const parent = item.parentElement;
    if (!parent) return;
    const known = parting.get(parent);
    const { was, gone } = known ?? { was: boxesOf(parent), gone: new Map() };
    gone.set(item, over);
    if (known) return;
    parting.set(parent, { was, gone });
    queueMicrotask(() => {
      parting.delete(parent);
      // Kap da gidiyorsa içindeki onunla solar, ayrıca kaymaz.
      if (!parent.isConnected || parent.closest('[inert]')) return;
      const now = boxesOf(parent);
      const fresh = arrange(was, now, { after });
      for (const [child, stays] of gone) if (!child.isConnected && (stays || !fresh)) leave(child, parent, parent, was.get(child)!, pathUnder(was.get(child)!, was, now));
    });
  };
};

/**
 * Tek başına giden bileşenin `ref`i. Kabı uygulamanındır: görüntüsünü oraya giderken kendisi bırakır, kalanlar kayar.
 * Yerine içerik geldiyse görüntü kalmaz, içerik belirir. Kabıyla birlikte giden öğe oynamaz.
 */
export const leaving = part(false);

/** Yer tutucunun `ref`i: yazısı yoktur, gelen içeriğin üstünden solar. Arada boş kare görünmez. */
export const dissolving = part(true);

/** Yerine başkası gelen, yazısı olan parçanın `ref`i: eskisi durduğu yerde solar, yenisi onun ardından belirir. İki yazı üst üste okunmaz. */
export const swapping = part(true, true);

const arrived = new WeakSet<Element>();

/** Sonradan gelen bileşenin `ref`i: kalanlar ona kayarak yer açar, giderken yerini kayarak kapatır. */
export const arriving = (item: HTMLElement | null) => {
  const end = leaving(item);
  if (item && end && !arrived.has(item)) {
    arrived.add(item);
    const parent = item.parentElement!;
    const now = boxesOf(parent);
    const own = now.get(item)!;
    item.style.display = 'none';
    const was = boxesOf(parent);
    item.style.display = '';
    now.delete(item);
    arrange(was, now);
    const path = pathUnder(own, was, now);
    if (path) play(item, [covered(path), covered(0)], 'slide');
  }
  return end;
};
