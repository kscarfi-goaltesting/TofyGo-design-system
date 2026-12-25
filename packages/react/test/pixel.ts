import { page } from 'vitest/browser';

/** Öğenin ekranda görünen bir pikselinin rengi: onu örten her şeyle birlikte. `at` öğenin eniyle boyunu alır, noktayı söyler. */
export async function pixelOf(element: Element, at: (width: number, height: number) => [x: number, y: number]): Promise<string> {
  const shot = (await page.screenshot({ element, base64: true, save: false })) as unknown as string | { base64: string };
  const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${typeof shot === 'string' ? shot : shot.base64}`)).blob());
  const paper = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
  paper.drawImage(image, 0, 0);
  const [x, y] = at(image.width, image.height);
  return `rgb(${paper.getImageData(Math.round(x), Math.round(y), 1, 1).data.slice(0, 3).join(', ')})`;
}
