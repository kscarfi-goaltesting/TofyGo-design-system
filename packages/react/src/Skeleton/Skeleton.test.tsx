import { describe, expect, it } from 'vitest';
import { skeletonShapes } from '@tofygo/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ListItem } from '../ListItem/ListItem.tsx';
import { Text } from '../Text/Text.tsx';
import { Skeleton } from './Skeleton.tsx';

describe('Skeleton', () => {
  it('adı olan bir kez söylenir, öbürleri gizlidir', async () => {
    const screen = await render(
      <>
        <Skeleton label="Loading reports" />
        <Skeleton shape="row" testID="silent" />
      </>,
    );
    const status = screen.getByRole('status');
    expect(status.elements()).toHaveLength(1);
    expect(status.element()).toHaveTextContent('');
    await expect.poll(() => status.element().textContent, { timeout: 2500 }).toBe('Loading reports');
    await expect.element(screen.getByTestId('silent')).toHaveAttribute('aria-hidden', 'true');
    await expectNoAxeProblems(screen.container);
  });

  it('yazının ve satırın yeri, gelecek içerikle aynı yüksekliktedir', async () => {
    const screen = await render(
      <div style={{ width: 320 }}>
        <Skeleton count={1} testID="text-place" />
        <Text testID="text">Ready</Text>
        <Skeleton shape="row" testID="row-place" />
        <ListItem testID="row" title="Class 4A" description="24 children" />
      </div>,
    );
    const height = (id: string) => screen.getByTestId(id).element().getBoundingClientRect().height;
    expect(height('text-place')).toBe(height('text'));
    expect(height('row-place')).toBeCloseTo(height('row'), 0);
  });

  it('hiçbir biçimi kıpırdamaz', async () => {
    const screen = await render(
      <>
        {skeletonShapes.map((shape) => (
          <Skeleton key={shape} shape={shape} />
        ))}
      </>,
    );
    expect(screen.container.getAnimations({ subtree: true })).toHaveLength(0);
  });
});
