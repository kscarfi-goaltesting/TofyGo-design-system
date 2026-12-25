import { boxIn } from './slide.tsx';

type Box = ReturnType<typeof boxIn>;
type Boxes = Map<HTMLElement, Box>;

/** Token'daki süre ve eğriyle oynatır. Azaltılmış harekette `fade` dışındaki süreler sıfırdır: hiçbir şey yol almaz. */
function play(item: Element, frames: Keyframe[], name: 'slide' | 'place' | 'fade' | 'close', composite?: CompositeOperation) {
  const [, time = 0, unit, easing] = /([\d.]+)(m?s) ?(.*)/.exec(getComputedStyle(item).getPropertyValue(`--ds-motion-${name}`)) ?? [];
  return item.animate(frames, { duration: +time * (unit === 's' ? 1000 : 1), easing: easing || undefined, composite });
}

/** Öğenin geldiği ve döndüğü yer: `--_from` (`base.css`). Vermeyen öğe damga gibi küçükten oturur. */
const away = { transform: 'var(--_from, scale(var(--ds-scale-mark)))' };

/** Öğelerin kaptaki yeri. Giden görüntüler (`inert`) sayılmaz. */
const boxesOf = (root: Element, items: Iterable<Element> = root.children): Boxes =>
  new Map([...items].filter((item): item is HTMLElement => item instanceof HTMLElement && !item.inert).map((item) => [item, boxIn(root, item)]));

/**
 * Kabın önceki hâlinden şimdikine: kalan öğe eski yerinden yenisine kayar, gelen belirir. Gelen varsa `true`.
 * Kaymalar birbirine eklenir: hızlı değişen liste yarıda kesilir, zıplamaz.
 */
function arrange(was: Boxes, now: Boxes, settle?: boolean) {
  let fresh = false;
  for (const [item, { x, y }] of now) {
    const from = was.get(item);
    if (!from) {
      fresh = true;
      play(item, [{ opacity: 0 }, {}], 'fade');
      if (settle) play(item, [away, {}], 'place');
    } else if (from.x !== x || from.y !== y) play(item, [{ transform: `translate(${from.x - x}px, ${from.y - y}px)` }, { transform: 'none' }], 'slide', 'add');
  }
  return fresh;
}

/** Gidenin görüntüsü: yerini hemen boşaltır, geldiği yoldan döner ve kalkar. Basılmaz, odaklanmaz, okunmaz. */
function leave(item: HTMLElement, parent: Element, root: Element, { x, y, width, height }: Box) {
  item.inert = true;
  item.ariaHidden = 'true';
  // Ölçü tam sayıya yuvarlanır; bir piksel pay olmazsa son harf alt satıra iner.
  Object.assign(item.style, { position: 'absolute', margin: 0, opacity: 0, width: `${width + 1}px`, height: `${height}px` });
  parent.append(item);
  // Sayfaya yeniden konan öğenin geliş hareketi baştan başlar; giderken bir daha gelmesin.
  for (const own of item.getAnimations({ subtree: true })) own.cancel();
  const at = boxIn(root, item);
  item.style.translate = `${x - at.x}px ${y - at.y}px`;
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
 */
export const moving = (items: string) => (root: HTMLElement | null) => {
  // Hareketi bilmeyen test ortamında liste yine çalışır.
  if (!root?.animate) return;
  const measure = () => boxesOf(root, root.querySelectorAll(items));
  let last = measure();
  const changes = new MutationObserver((records) => {
    const now = measure();
    // Yerine yenisi gelen öğenin görüntüsü kalmaz: iki yazı üst üste okunmasın. Tablo satırı da tek başına çizilemez.
    for (const { target, removedNodes } of arrange(last, now, true) ? [] : records)
      for (const node of removedNodes)
        for (const [item, box] of last) if (!now.has(item) && node.contains(item) && !item.matches(`tr, :is(${items}) *`)) leave(item, target as Element, root, box);
    changes.takeRecords();
    last = now;
  });
  changes.observe(root, { childList: true, subtree: true });
  // Kap daralınca kayılmaz: yeni yerler yalnızca ölçülür.
  const sizes = new ResizeObserver(() => (last = measure()));
  sizes.observe(root);
  // Geç gelen yazı tipi de yerleri değiştirir, kabın boyu aynı kalsa bile.
  const { fonts } = root.ownerDocument;
  const seen = () => (last = measure());
  fonts?.addEventListener('loadingdone', seen);
  return () => {
    fonts?.removeEventListener('loadingdone', seen);
    changes.disconnect();
    sizes.disconnect();
  };
};

/** Bu çizimde gidenler ve kaplarının önceki hâli. Kap bir kez ölçülür: birlikte giden iki öğe, kalanı iki kez kaydırmaz. */
const parting = new Map<Element, { was: Boxes; gone: Map<HTMLElement, boolean> }>();

const part = (over: boolean) => (item: HTMLElement | null) => {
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
      const fresh = arrange(was, boxesOf(parent));
      for (const [child, stays] of gone) if (!child.isConnected && (stays || !fresh)) leave(child, parent, parent, was.get(child)!);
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

const arrived = new WeakSet<Element>();

/** Sonradan gelen bileşenin `ref`i: kalanlar ona kayarak yer açar, giderken yerini kayarak kapatır. */
export const arriving = (item: HTMLElement | null) => {
  const end = leaving(item);
  if (item && end && !arrived.has(item)) {
    arrived.add(item);
    const parent = item.parentElement!;
    const now = boxesOf(parent);
    item.style.display = 'none';
    const was = boxesOf(parent);
    item.style.display = '';
    now.delete(item);
    arrange(was, now);
  }
  return end;
};
