import type { ReactElement } from 'react';
import { fireEvent } from '@testing-library/react-native';
import { Dimensions } from 'react-native';
import { hasCharacter } from '@ds/brand';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Button, Celebration, DayDone, LoadingState, OfflineState } from '../index.ts';

const nothing = () => {};
const screens: Record<string, ReactElement> = {
  DayDone: <DayDone onClose={nothing} description="Istanbul is in your passport." />,
  OfflineState: <OfflineState size="full" onRetry={nothing} />,
  LoadingState: <LoadingState phase="long" action={<Button>Go back</Button>} />,
  'Celebration, görev': <Celebration kind="task" title="Task done!" stars={3} ink={2} onAction={nothing} />,
  'Celebration, şehir': <Celebration kind="city" city="london" title="We were here!" onAction={nothing} />,
};

describe('Tam ekran durumlar', () => {
  afterEach(() => jest.restoreAllMocks());

  /** Çizimin ve cümlenin ortak kutusu: butonun dört üstü (eylem, yan, gövde). */
  const drawn = async (ui: ReactElement, width: number, height: number) => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width, height, scale: 3, fontScale: 1 });
    const { getAllByRole, unmount } = await render(ui, { motion: 'reduce' });
    let side = getAllByRole('button').at(-1)!.parent!;
    while (side.parent && styleOf(side.parent).justifyContent !== 'center') side = side.parent;
    const found = { way: styleOf(side.parent!).flexDirection, basis: styleOf(side).flexBasis, grow: styleOf(side).flexGrow };
    await unmount();
    return found;
  };

  it.each(Object.entries(screens))('%s: yatay telefonda çizim cümlenin yanına geçer, dik telefonda buton alta iner', async (_, ui) => {
    expect(await drawn(ui, 844, 390)).toEqual({ way: 'row-reverse', basis: getTokens().size.content.narrow, grow: undefined });
    expect(await drawn(ui, 390, 844)).toEqual({ way: undefined, basis: undefined, grow: 1 });
    // Tablette ikisi de değildir: buton cümlenin altında durur.
    expect(await drawn(ui, 820, 1180)).toEqual({ way: undefined, basis: undefined, grow: undefined });
  });

  (hasCharacter ? it : it.skip)('alçak pencerede küçülen karakterdir: cümle ile butondan kalan yere sığar', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 1366, height: 650, scale: 2, fontScale: 1 });
    const { getByRole } = await render(<DayDone onClose={nothing} />, { motion: 'reduce' });
    const { size, tallest } = getTokens().characterStage;
    const art = getByRole('img').parent!;
    expect(styleOf(art)).toMatchObject({ flexGrow: 1000, flexShrink: 0, flexBasis: size.sm, maxHeight: tallest.wide * 650 });
    for (const height of [300, 180]) {
      await fireEvent(art, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 480, height } } });
      const stage = getByRole('img');
      const [frame] = stage.children;
      expect(Number(styleOf(stage).width) / Number(styleOf(frame as typeof stage).aspectRatio)).toBeCloseTo(height);
    }
  });
});
