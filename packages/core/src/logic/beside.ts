/** Ekrandaki kutu. Web'in öğesi de React Native'in görünümü de budur; çekirdek ikisini de tanımaz. */
export interface Placed {
  readonly parentElement: Placed | null;
  readonly children: ArrayLike<Placed>;
  getBoundingClientRect(): { readonly x: number; readonly y: number; readonly width: number; readonly height: number };
}

/** `roomBeside` ayarları. Ölçüler piksel. */
export interface BesideOptions {
  /** Hedef, verilen kutunun her yandan bu kadar içindedir. */
  inset?: number | undefined;
  /** Figürün boyu, eninin katı. */
  ratio: number;
  /** Figürün hedefe, komşularına ve ekranın kenarına uzaklığı. */
  gap: number;
  /** Figür bundan geniş olmaz. */
  most: number;
  /** Bundan dar kalacaksa hiç gelmez. */
  least: number;
  /** Ekranın eni. */
  screen: number;
  /** Sağdan sola ekranda figür hedefin öbür yanında durur. */
  rtl?: boolean | undefined;
  /** Kap dışına taşanı kesiyor mu? */
  clips?: ((box: Placed) => boolean) | undefined;
}

/**
 * Hedefin yanında duran ve onunla aynı yere basan figüre kalan en, piksel. Sığmıyorsa 0.
 *
 * Yeri baştan ayrılmaz, boyu o andaki boşluktur. Hedeften ekranın köküne kadar her komşu bir kez ölçülür: figür ya onun yanında ya
 * altında kalır, hiçbirinin üstüne gelmez. Hedefi içine alan kutu zemindir, engel sayılmaz.
 */
export function roomBeside(box: Placed, { inset = 0, ratio, gap, most, least, screen, rtl, clips }: BesideOptions): number {
  /** Uzaklıklar figürün durduğu kenardan ölçülür: sağdan sola ekran aynadır. */
  const spotOf = (near: Placed) => {
    const { x, y, width, height } = near.getBoundingClientRect();
    const start = rtl ? screen - x - width : x;
    return { start, end: start + width, top: y, bottom: y + height };
  };
  const target = spotOf(box);
  /** Figürün hedefe bakan kenarı ve bastığı yer. */
  const edge = target.start + inset - gap;
  const ground = target.bottom - inset;
  /** Yandaki ya da üstteki çizgi ile figür arasına sığan en. */
  const after = (line: number) => edge - gap - line;
  const under = (line: number) => (ground - gap - line) / ratio;
  let room = Math.min(most, after(0), under(0));
  for (let here = box; here.parentElement; here = here.parentElement) {
    const parent = here.parentElement;
    if (clips?.(parent)) {
      const { start, top } = spotOf(parent);
      room = Math.min(room, after(start), under(top));
    }
    for (const near of Array.from(parent.children)) {
      const { start, end, top, bottom } = spotOf(near);
      const isBeside = start < edge && top < ground && end - start > 1 && bottom - top > 1;
      const isBehind = end >= target.end - inset && bottom >= ground;
      if (near !== here && isBeside && !isBehind) room = Math.min(room, Math.max(after(end), under(bottom)));
    }
  }
  return room < least ? 0 : Math.floor(room);
}
