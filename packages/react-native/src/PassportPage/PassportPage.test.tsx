import { hasCharacter } from '@ds/brand';
import { stampSpot } from '@ds/core';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { getTokens } from '@ds/tokens/native';
import { Dimensions, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Button } from '../Button/Button.tsx';
import { ScreenTransition } from '../ScreenTransition/ScreenTransition.tsx';
import { PassportPage } from './PassportPage.tsx';

const stamps = [
  { city: 'london', stamped: true, note: '24 May' },
  { city: 'istanbul', stamped: true },
  { city: 'tokyo', stamped: false },
] as const;

const layout = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 400 } } });

describe('PassportPage', () => {
  it('sayfanın adını, damga sayısını ve damgaları okur', async () => {
    const { getByRole, getByText, getByLabelText, queryByRole } = await render(<PassportPage title="My passport" stamps={stamps} />);
    expect(getByRole('heading', { name: 'My passport' })).toBeOnTheScreen();
    expect(getByText('2 stamps')).toBeOnTheScreen();
    expect(getByLabelText('London stamp')).toBeOnTheScreen();
    expect(getByLabelText('A space for the Tokyo stamp')).toBeOnTheScreen();
    expect(queryByRole('button')).toBeNull();
  });

  it('sayfa hışırtıyla açılır, yeni damga inince onun sesi istenir', async () => {
    const { play } = await render(<PassportPage title="My passport" stamps={stamps} newStamp="istanbul" />);
    expect(play.mock.calls).toEqual([['passport-open']]);
    await waitFor(() => expect(play.mock.calls).toEqual([['passport-open'], ['stamp']]));
  });

  it('basılan damga butondur, boş yer değildir', async () => {
    const press = jest.fn();
    const { getAllByRole, getByRole } = await render(<PassportPage title="My passport" stamps={stamps} onPressStamp={press} />);
    expect(getAllByRole('button')).toHaveLength(2);
    await fireEvent.press(getByRole('button', { name: 'London, 24 May' }));
    expect(press.mock.calls).toEqual([['london']]);
  });

  it('damga yokken ilk şehri sorar', async () => {
    const { getByText } = await render(<PassportPage title="My passport" stamps={[{ city: 'tokyo', stamped: false }]} />);
    expect(getByText('No stamps yet. Where first?')).toBeOnTheScreen();
  });

  it('damganın altında şehrin adı ve günü yazar, boş yerde yalnızca ad durur', async () => {
    const { getByText, queryByText } = await render(<PassportPage title="My passport" stamps={[...stamps.slice(0, 2), { city: 'tokyo', stamped: false, note: 'Soon' }]} />);
    for (const name of ['London', 'Istanbul', 'Tokyo']) expect(getByText(name, { includeHiddenElements: true })).toBeTruthy();
    expect(getByText('24 May')).toBeTruthy();
    expect(queryByText('Soon')).toBeNull();
  });

  it.each([
    [390, 2, 'md', 'narrow'],
    [700, 2, 'xl', 'narrow'],
    [1200, 4, 'xl', 'wide'],
  ] as const)('%i px sayfada %i damga yan yana durur; ikişerken basamak alçaktır', async (width, columns, step, drop) => {
    const { getByTestId, container } = await render(<PassportPage title="My passport" stamps={[...stamps, { city: 'cairo', stamped: false }]} testID="page" />);
    const { gap, column, drop: drops } = getTokens().passportPage;
    const inner = width - 2 * getTokens().surface.padding.lg;
    const byRole = (role: string) => container.queryAll((node) => node.props.role === role);
    await fireEvent(getByTestId('page').children[0] as Parameters<typeof fireEvent>[0], 'layout', layout(width));
    await fireEvent(byRole('list')[0]!, 'layout', layout(inner));
    const [first, second] = byRole('listitem').map((item) => StyleSheet.flatten(item.props.style) as { width: number; paddingTop: number });
    const cell = first!.width;
    expect(cell).toBeGreaterThanOrEqual(column[step]);
    const between = columns === 2 && step === 'xl' ? gap.lg : gap[step];
    expect(Math.round((inner + between) / (cell + between))).toBe(columns);
    // Telefonda damga `lg` boyundadır, sütununa sığacak kadar küçülür.
    expect(second!.paddingTop).toBeCloseTo(stampSpot(1).drop * drops[drop] * getTokens().stamp.size[step === 'md' ? 'lg' : step], 3);
  });

  it('sayfa daha açılmamışken eni bilinmiyor sayılır, damga eksi boy almaz', async () => {
    const { container, toJSON } = await render(<PassportPage title="My passport" stamps={stamps} />);
    const before = JSON.stringify(toJSON());
    await fireEvent(container.queryAll((node) => node.props.role === 'list')[0]!, 'layout', layout(0));
    expect(JSON.stringify(toJSON())).toBe(before);
    expect(before.match(/"(width|height)":"?-/g)).toBeNull();
  });

  it('yeni damganın çevresinde mürekkep kalır', async () => {
    const ink = getTokens().passportPage.newRing;
    const count = (tree: unknown) => JSON.stringify(tree).split(`"strokeWidth":${ink}`).length - 1;
    const plain = await render(<PassportPage title="My passport" stamps={stamps} />);
    expect(count(plain.toJSON())).toBe(0);
    const fresh = await render(<PassportPage title="My passport" stamps={stamps} newStamp="istanbul" />, { motion: 'reduce' });
    expect(count(fresh.toJSON())).toBe(1);
  });

  it('çocuğun izi bastığı yerdedir, öbürleri kalan yerlere sırayla gelir', async () => {
    const marked = [stamps[0], { ...stamps[1], mark: { x: 0.7, y: 0.75, turn: 4, ink: 0.5 } }, stamps[2]];
    const { container } = await render(<PassportPage title="My passport" stamps={marked} />);
    const byRole = (role: string) => container.queryAll((node) => node.props.role === role);
    await fireEvent(byRole('list')[0]!, 'layout', layout(330));
    expect(byRole('img').map((node) => node.props['aria-label'])).toEqual(['London stamp', 'A space for the Tokyo stamp', 'Istanbul stamp']);
    const [london, tokyo, istanbul] = byRole('listitem').map((item) => StyleSheet.flatten(item.props.style) as { left: number; top: number; width: number });
    expect(london).toMatchObject({ left: 0, top: 0 });
    expect(tokyo).toMatchObject({ left: london!.width + getTokens().passportPage.gap.lg, top: 0 });
    expect(istanbul!.left).toBe(tokyo!.left);
    expect(istanbul!.top).toBeGreaterThan(istanbul!.width / 2);
    expect(JSON.stringify(byRole('img')[2]!.props.style)).toContain('"rotate":"4deg"');
  });

  it('sayfanın tek işi altında durur, karakter yanındadır; okunuşa karışmaz', async () => {
    const { container, getByRole } = await render(
      <PassportPage title="My passport" stamps={stamps}>
        <Button fullWidth>Go to Tokyo</Button>
      </PassportPage>,
    );
    expect(getByRole('button', { name: 'Go to Tokyo' })).toBeOnTheScreen();
    expect(container.queryAll((node) => node.props.role === 'img')).toHaveLength(3);
    const [place, ...others] = container.queryAll((node) => styleOf(node).pointerEvents === 'none' && styleOf(node).flexShrink === 0);
    expect(others).toEqual([]);
    expect(!!place).toBe(hasCharacter);
    // Yeri baştan bellidir. Saydam payı ekranın kenarından taşmaz.
    if (place) expect(styleOf(place)).toMatchObject({ overflow: 'hidden', width: expect.any(Number) as number, height: expect.any(Number) as number });
  });

  (hasCharacter ? it : it.skip)('şehre yürünürken sayfanın karakteri hemen çekilir, yeri durur: ekranda iki karakter olmaz', async () => {
    const screens = (screenKey: 'passport' | 'today') => (
      <ScreenTransition screenKey={screenKey} kind="city">
        <PassportPage title={screenKey} stamps={stamps}>
          {screenKey === 'passport' && <Button fullWidth>Go to Tokyo</Button>}
        </PassportPage>
      </ScreenTransition>
    );
    const { container, update } = await render(screens('passport'));
    const place = () => container.queryAll((node) => styleOf(node).pointerEvents === 'none' && styleOf(node).flexShrink === 0)[0]!;
    const { width, height } = styleOf(place());
    expect(place().children).toHaveLength(1);
    await update(screens('today'));
    expect(place().children).toHaveLength(0);
    expect(styleOf(place())).toMatchObject({ width, height });
  });

  it('büyük yazıda iş daha çok yer ister: sığmazsa karakter üstüne çıkar', async () => {
    const needs = async (fontScale: number) => {
      const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });
      const { container, unmount } = await render(
        <PassportPage title="My passport" stamps={stamps}>
          <Button fullWidth>Go to Tokyo</Button>
        </PassportPage>,
      );
      const row = container.queryAll((node) => styleOf(node).flexWrap === 'wrap-reverse')[0]!;
      const basis = Number(styleOf(row.children[0] as typeof row).flexBasis);
      await unmount();
      window.mockRestore();
      return basis;
    };
    const { textWidth } = getTokens().passportPage.work;
    expect(await needs(1)).toBe(textWidth);
    expect(await needs(2)).toBe(2 * textWidth);
  });
});
