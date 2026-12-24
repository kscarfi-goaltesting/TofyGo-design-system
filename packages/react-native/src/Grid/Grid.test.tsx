import { Dimensions } from 'react-native';
import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Text } from '../Text/Text.tsx';
import { Grid, type GridProps } from './Grid.tsx';

const widthsAt = async (width: number, props: Partial<GridProps> = {}) => {
  const screen = await render(
    <Grid testID="grid" {...props}>
      {['a', 'b', 'c', 'd'].map((name) => (
        <Text key={name}>{name}</Text>
      ))}
    </Grid>,
  );
  await fireEvent(screen.getByTestId('grid'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 100 } } });
  const cell = screen.getByText('a').parent!;
  const { width: found } = Object.assign({}, ...[cell.props.style].flat(Infinity)) as { width: number };
  await screen.unmount();
  return found;
};

const textAt = (fontScale: number) => jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });

describe('Grid', () => {
  beforeEach(() => void textAt(1));
  afterEach(() => jest.restoreAllMocks());

  it('sütun sayısını kabın genişliği belirler', async () => {
    expect(await widthsAt(320)).toBe(320);
    expect(await widthsAt(520)).toBe(252);
    expect(await widthsAt(1024)).toBe(244);
  });

  it('`maxColumns` geniş kapta da aşılmaz', async () => {
    expect(await widthsAt(1280, { maxColumns: 2 })).toBe(632);
  });

  it('parça genişliği değişince sütun sayısı da değişir', async () => {
    expect(await widthsAt(342, { itemWidth: 'xs' })).toBe(163);
  });

  it('telefonun yazısı büyüyünce sütun azalır, kelime ortadan bölünmez', async () => {
    textAt(2);
    expect(await widthsAt(342, { itemWidth: 'xs' })).toBe(342);
    expect(await widthsAt(1024)).toBe(504);
  });
});
