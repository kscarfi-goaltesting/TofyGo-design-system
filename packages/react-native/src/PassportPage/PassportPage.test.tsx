import { stampSpot } from '@ds/core';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { getTokens } from '@ds/tokens/native';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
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
});
