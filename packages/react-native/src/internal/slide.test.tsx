import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Slide } from './slide.tsx';

const box = { x: 4, y: 4, width: 90, height: 40 };
const line = 3;
/** Parçanın başladığı ve bittiği yer. */
const span = (part: TestInstance): [number, number] => {
  const { width, transform } = styleOf(part) as unknown as { width: number; transform: { translateX?: number; scaleX?: number }[] };
  const { translateX = 0, scaleX = 1 } = Object.assign({}, ...transform) as { translateX?: number; scaleX?: number };
  return [translateX, translateX + width * scaleX];
};

describe('Slide', () => {
  it.each([12, 2, 0, -4])('köşe %i iken zemin kutusundan taşmaz, gövde kenar çizgisini örtmez', async (radius) => {
    const slide = { at: 'a', box, moving: false, wraps: false, measure: () => () => {} };
    const { container } = await render(<Slide slide={slide} fill="transparent" line={line} radius={radius} />);
    const [left, right, body] = container.queryAll((node) => styleOf(node).backgroundColor === 'transparent').map(span);
    expect(left![0]).toBe(box.x);
    expect(right![1]).toBe(box.x + box.width);
    expect(body![0]).toBeGreaterThanOrEqual(box.x + line);
    expect(body![1]).toBeLessThanOrEqual(box.x + box.width - line);
  });
});
