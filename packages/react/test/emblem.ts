import { emblemShape } from '@ds/brand';
import { expect } from 'vitest';

const overlap = (a: DOMRect, b: DOMRect) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

/** Köşedeki izin ekranda görünen parçaları ve gövdesi, kabının kestiği hâliyle. Çizilmeyen iz boş dizi verir. */
export function emblemParts(card: Element): DOMRect[] {
  return [...card.querySelectorAll('.ds-face-emblem')].flatMap((region) => {
    const clip = region.getBoundingClientRect();
    return [...region.querySelectorAll('ellipse, path')].flatMap((part) => {
      const box = part.getBoundingClientRect();
      const [left, top] = [Math.max(box.left, clip.left), Math.max(box.top, clip.top)];
      const [width, height] = [Math.min(box.right, clip.right) - left, Math.min(box.bottom, clip.bottom) - top];
      return width > 0 && height > 0 ? [new DOMRect(left, top, width, height)] : [];
    });
  });
}

/** İz gerçekten görünür, sınav boş yere geçmez. Kendi amblemi olmayan marka köşeye iz basmaz. */
export function expectEmblem(card: Element): DOMRect[] {
  const parts = emblemParts(card);
  if (emblemShape.own) expect(parts.length).toBeGreaterThan(1);
  else expect(parts).toEqual([]);
  return parts;
}

/** İzin üstüne düşen yazı satırları ve butonlar. Yazının kutusu değil, harflerin durduğu satırlar ölçülür. */
export function emblemHits(card: Element, texts: string): string[] {
  const parts = emblemParts(card);
  return [...card.querySelectorAll(texts)].flatMap((node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    const boxes = node.matches('button') ? [node.getBoundingClientRect()] : [...range.getClientRects()];
    return boxes.some((box) => parts.some((part) => overlap(box, part))) ? [node.textContent || node.className] : [];
  });
}
