import { fireEvent } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { Image } from './Image.tsx';

type Screen = Awaited<ReturnType<typeof render>>;
const art = (screen: Screen) => screen.container.queryAll((node) => node.type === 'Image')[0]!;

describe('Image', () => {
  it('ne olduğu beklerken de okunur', async () => {
    const { getByRole } = await render(<Image source="https://example.com/cat.png" alt="A cat on a bench" />);
    expect(getByRole('img', { name: 'A cat on a bench' })).toBeTruthy();
  });

  it('yüklenince haber verir', async () => {
    const onLoad = jest.fn();
    const screen = await render(<Image source="https://example.com/cat.png" alt="A cat" onLoad={onLoad} />);
    await fireEvent(art(screen), 'load');
    expect(onLoad).toHaveBeenCalledTimes(1);
  });

  it('yüklenemeyince yerine ne olduğu yazılır, adı kalır', async () => {
    const onError = jest.fn();
    const screen = await render(<Image source="https://example.com/cat.png" alt="A cat on a bench" onError={onError} />);
    await fireEvent(art(screen), 'error');
    expect(onError).toHaveBeenCalledTimes(1);
    expect(screen.getByText('A cat on a bench', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'A cat on a bench' })).toBeTruthy();
  });

  it('kendi yedek parçası verilirse o görünür', async () => {
    const screen = await render(<Image source="https://example.com/cat.png" alt="A cat" fallback={<Text>Picture is on its way</Text>} />);
    await fireEvent(art(screen), 'error');
    expect(screen.getByText('Picture is on its way')).toBeTruthy();
  });

  it('alçak çerçevede ikon çizilmez, yer yazıya kalır', async () => {
    const screen = await render(<Image source="" alt="A clock on a station wall" ratio="16:9" testID="frame" />);
    const icons = async (width: number) => {
      await fireEvent(screen.getByTestId('frame'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: (width * 9) / 16 } } });
      return screen.container.queryAll((node) => node.type === 'RNSVGSvgView').length;
    };
    expect(await icons(176)).toBe(0);
    expect(await icons(320)).toBe(1);
  });

  it('eni verilen görsel dizide o ende durur ve daralabilir, ızgarada göz kadar olur; verilmezse kabını doldurur', async () => {
    const picture = <Image source={1} alt="A cat" ratio="1:1" width="sm" testID="frame" />;
    const screen = await render(<Stack direction="horizontal">{picture}</Stack>);
    const style = () => StyleSheet.flatten(screen.getByTestId('frame').props.style);
    expect(style()).toMatchObject({ width: 160, maxWidth: '100%', minWidth: 0 });
    expect(style().flexShrink).toBeGreaterThan(0);
    await screen.update(<Grid>{picture}</Grid>);
    expect(style()).toMatchObject({ width: '100%', maxWidth: 160 });
    await screen.update(<Image source={1} alt="A cat" testID="frame" />);
    expect(style()).toMatchObject({ width: '100%' });
    expect(style().maxWidth).toBeUndefined();
  });

  it('süs görseli okunmaz', async () => {
    const { queryByRole } = await render(<Image source={1} alt="" />);
    expect(queryByRole('img')).toBeNull();
  });

  it('adres değişince önceki sonuç silinir', async () => {
    const screen = await render(<Image source="https://example.com/a.png" alt="A" />);
    await fireEvent(art(screen), 'error');
    await screen.update(<Image source="https://example.com/b.png" alt="B" />);
    expect(art(screen).props.source).toEqual({ uri: 'https://example.com/b.png' });
  });
});
