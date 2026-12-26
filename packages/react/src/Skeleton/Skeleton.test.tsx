import { describe, expect, it } from 'vitest';
import { skeletonKinds } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { ListItem } from '../ListItem/ListItem.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { Skeleton } from './Skeleton.tsx';

describe('Skeleton', () => {
  it('adı olan bir kez söylenir, öbürleri gizlidir', async () => {
    const screen = await render(
      <>
        <Skeleton label="Loading reports" />
        <Skeleton kind="row" testID="silent" />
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
        <Skeleton kind="row" testID="row-place" />
        <ListItem testID="row" title="Class 4A" description="24 children" />
      </div>,
    );
    const height = (id: string) => screen.getByTestId(id).element().getBoundingClientRect().height;
    expect(height('text-place')).toBe(height('text'));
    expect(height('row-place')).toBeCloseTo(height('row'), 0);
  });

  it('yazı satırı içinde durduğu kaptan geniş olmaz: dışarıdaki parçanın eni ona geçmez', async () => {
    const { container } = await render(
      <SafeAreaScreen width="wide">
        <Card>
          <Skeleton count={3} />
        </Card>
      </SafeAreaScreen>,
      { audience: 'adult' },
    );
    for (const line of container.querySelectorAll('.ds-skeleton__line')) expect(parseFloat(getComputedStyle(line, '::before').inlineSize)).toBeLessThanOrEqual(line.getBoundingClientRect().width);
  });

  it('yan yana dizide profil resmi ve buton kendi eninde durur, kalan yer yazınındır', async () => {
    const screen = await render(
      <div style={{ width: 400 }}>
        <Stack direction="horizontal">
          <Skeleton kind="avatar" testID="avatar" />
          <Skeleton kind="heading" testID="heading" />
          <Skeleton kind="button" testID="button" />
        </Stack>
      </div>,
    );
    const { avatar, skeleton, space } = getTokens();
    const width = (id: string) => screen.getByTestId(id).element().getBoundingClientRect().width;
    expect(['avatar', 'button'].map(width)).toEqual([avatar.size.md, skeleton.buttonWidth]);
    expect(width('heading')).toBeCloseTo(400 - avatar.size.md - skeleton.buttonWidth - space.sm * 2, 0);
  });

  it('hiçbir biçimi kıpırdamaz', async () => {
    const screen = await render(
      <>
        {skeletonKinds.map((kind) => (
          <Skeleton key={kind} kind={kind} />
        ))}
      </>,
    );
    expect(screen.container.getAnimations({ subtree: true })).toHaveLength(0);
  });
});
