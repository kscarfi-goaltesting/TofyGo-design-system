import type { ReactElement } from 'react';
import { Dimensions } from 'react-native';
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
});
