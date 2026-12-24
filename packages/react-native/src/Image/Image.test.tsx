import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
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
