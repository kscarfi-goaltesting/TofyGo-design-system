import { expect, it } from 'vitest';
import { renderHook } from 'vitest-browser-react';
import { useFresh, useLastShown } from '../../src/index.ts';

it('ekranla gelen değer yeni sayılmaz, değişen değer yeniden doğar', async () => {
  const { result, rerender } = await renderHook((value?: unknown) => useFresh(value), { initialProps: 3 as unknown });
  expect(result.current).toEqual([0, undefined]);
  await rerender(3);
  expect(result.current).toEqual([0, undefined]);
  await rerender(4);
  expect(result.current).toEqual([1, true]);
  // Eski değere dönmek de bir değişimdir.
  await rerender(3);
  expect(result.current).toEqual([2, true]);
});

it('kapanan parça son göründüğü hâlde kalır, yeniden açılınca yenisi gelir', async () => {
  const { result, rerender } = await renderHook((props?: { open: boolean; title: string }) => useLastShown(props!.open, props!.title), { initialProps: { open: true, title: 'Two children' } });
  await rerender({ open: true, title: 'Three children' });
  expect(result.current).toBe('Three children');
  await rerender({ open: false, title: 'Six children' });
  expect(result.current).toBe('Three children');
  await rerender({ open: true, title: 'One child' });
  expect(result.current).toBe('One child');
});
