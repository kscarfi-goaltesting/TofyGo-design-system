import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

/** Kabın içindeki bir kutunun yeri, kabın köşesinden. */
export interface Spot { left: number; right: number; top: number; bottom: number; x: number; y: number }

/**
 * Kendi kabının içine çizilen çizgiler. Yerler ekrandan ölçülür, elle çizilmez; kutular yer değiştirince çizgi de değişir.
 * Kutular `data-node` adlarıyla bulunur.
 */
export function Lines({ route }: { route: (spots: ReadonlyMap<string, Spot>, frame: HTMLElement) => { path: string; dashed?: boolean }[] }) {
  const drawing = useRef<SVGSVGElement>(null);
  const [lines, setLines] = useState<ReturnType<typeof route>>([]);
  useLayoutEffect(() => {
    const frame = drawing.current?.parentElement;
    if (!frame) return;
    const draw = () => {
      const corner = frame.getBoundingClientRect();
      // Çizim, kabın kenar çizgisinin içinden başlar.
      const [left, top] = [corner.x + frame.clientLeft, corner.y + frame.clientTop];
      const spots = [...frame.querySelectorAll<HTMLElement>('[data-node]')].flatMap((node) => {
        const box = node.getBoundingClientRect();
        return box.width ? [[node.dataset.node!, { left: box.left - left, right: box.right - left, top: box.top - top, bottom: box.bottom - top, x: box.x - left + box.width / 2, y: box.y - top + box.height / 2 }] as const] : [];
      });
      setLines(route(new Map(spots), frame).filter(({ path }) => path));
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(frame);
    void document.fonts.ready.then(draw);
    return () => observer.disconnect();
  }, [route]);
  return (
    <svg className="doc-threads" aria-hidden="true" ref={drawing}>
      {lines.map(({ path, dashed }, index) => (
        <path key={index} d={path} data-dashed={dashed || undefined} />
      ))}
    </svg>
  );
}

/** Bir parçayı gösteren çerçeve. `box`: parçanın kabın köşesinden yeri. */
export const Ring = ({ box: { x, y, width, height }, dashed }: { box: { x: number; y: number; width: number; height: number }; dashed?: boolean }) => (
  <span className="doc-ring" data-dashed={dashed || undefined} style={{ '--_left': `${x}px`, '--_top': `${y}px`, '--_right': `${x + width}px`, '--_bottom': `${y + height}px` } as CSSProperties} />
);

/** Yan yana duran iki kutunun arasındaki eğri. */
export const curve = (a: Spot, b: Spot): string => {
  const middle = (a.right + b.left) / 2;
  return `M${a.right} ${a.y}C${middle} ${a.y} ${middle} ${b.y} ${b.left} ${b.y}`;
};

/** Köşenin yuvarlaklığı. */
const bend = 6;

/**
 * Bir kutudan çok kutuya giden ray. Önce yandaki boşluğa (`trunk`), oradan her satırın kendi arasına (`lane`) girer;
 * böylece hiçbir adın üstünden geçmez. `down`: ray kutunun altından mı çıkar?
 */
export function rail(from: Spot, to: readonly Spot[], { trunk, lane, down }: { trunk: number; lane: number; down: boolean }): string {
  if (!to.length) return '';
  const start = down ? from.bottom + lane : from.top - lane;
  const rows = new Map<number, Spot[]>();
  for (const spot of to) {
    const key = [...rows.keys()].find((top) => Math.abs(top - spot.top) < 2) ?? spot.top;
    rows.set(key, [...(rows.get(key) ?? []), spot]);
  }
  const out = down ? from.bottom : from.top;
  const toStart = Math.sign(start - out);
  const parts: string[] = [];
  let reached = false;
  for (const spots of rows.values()) {
    const same = Math.abs(spots[0]!.top - from.top) < 2;
    const below = spots[0]!.top > from.top;
    // Hedefin yolu, kendi satırının kaynağa bakan yanındadır.
    const at = same ? start : below ? spots[0]!.top - lane : spots[0]!.bottom + lane;
    const edge = (spot: Spot) => (same ? (down ? spot.bottom : spot.top) : below ? spot.top : spot.bottom);
    const far = spots.reduce((a, b) => (a.x > b.x ? a : b));
    const into = Math.sign(edge(far) - at);
    if (same) parts.push(`M${from.x} ${out}V${start - toStart * bend}Q${from.x} ${start} ${from.x + Math.sign(far.x - from.x) * bend} ${start}H${far.x - Math.sign(far.x - from.x) * bend}Q${far.x} ${start} ${far.x} ${start + into * bend}V${edge(far)}`);
    else if (Math.abs(at - start) < 1) parts.push(`M${from.x} ${out}V${start}M${Math.min(from.x, ...spots.map(({ x }) => x))} ${at}H${Math.max(from.x, far.x)}`);
    else {
      const turn = Math.sign(at - start);
      parts.push(`M${trunk} ${start + turn * bend}V${at - turn * bend}Q${trunk} ${at} ${trunk + bend} ${at}H${far.x - bend}Q${far.x} ${at} ${far.x} ${at + into * bend}V${edge(far)}`);
      if (!reached) parts.push(`M${from.x} ${out}V${start - toStart * bend}Q${from.x} ${start} ${from.x - bend} ${start}H${trunk + bend}Q${trunk} ${start} ${trunk} ${start + turn * bend}`);
      reached = true;
    }
    for (const spot of spots) if (spot !== far || (!same && Math.abs(at - start) < 1)) parts.push(`M${spot.x} ${at}V${edge(spot)}`);
  }
  return parts.join('');
}
