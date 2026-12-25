import type { KeyboardEvent } from 'react';

/**
 * Kutuların arasında ok tuşlarıyla gezinti: sağ ve sol sıradakine, yukarı ve aşağı komşu satırın en yakınına gider.
 * Yüzlerce kutu böylece klavyede tek duraktır. Kutular `data-walk` taşır, yalnızca birinin `tabIndex` değeri 0'dır.
 */
export function walk(event: KeyboardEvent<HTMLElement>): void {
  const boxes = [...event.currentTarget.querySelectorAll<HTMLElement>('[data-walk]')];
  const from = boxes.indexOf(event.target as HTMLElement);
  if (from < 0) return;
  const here = boxes[from]!.getBoundingClientRect();
  const beside = (down: boolean) => {
    const others = boxes.map((element) => ({ element, box: element.getBoundingClientRect() })).filter(({ box }) => (down ? box.y > here.y + 1 : box.y < here.y - 1));
    const row = down ? Math.min(...others.map(({ box }) => box.y)) : Math.max(...others.map(({ box }) => box.y));
    const away = ({ box }: (typeof others)[number]) => Math.abs(box.x + box.width / 2 - here.x - here.width / 2);
    return others.filter(({ box }) => Math.abs(box.y - row) < 2).sort((a, b) => away(a) - away(b))[0]?.element;
  };
  const moves: Record<string, () => HTMLElement | undefined> = { ArrowRight: () => boxes[from + 1], ArrowLeft: () => boxes[from - 1], ArrowDown: () => beside(true), ArrowUp: () => beside(false), Home: () => boxes[0], End: () => boxes.at(-1) };
  const next = moves[event.key]?.();
  if (!next) return;
  event.preventDefault();
  next.focus();
}
