import { Dimensions, Text, View } from 'react-native';
import { render } from '../../test/render.tsx';
import { ContainerScope, useAtLeast } from './container.tsx';

const Told = () => <Text>{[useAtLeast('md'), useAtLeast('md', 'height'), useAtLeast(undefined, 'height')].join(' ')}</Text>;
const at = (width: number, height: number) => jest.spyOn(Dimensions, 'get').mockReturnValue({ width, height, scale: 3, fontScale: 1 });

describe('useAtLeast', () => {
  afterEach(() => jest.restoreAllMocks());

  it.each([
    ['dik telefon', 390, 844, 'false true false'],
    ['yatay telefon', 844, 390, 'true false false'],
    ['boyu tam kırılımda', 390, 600, 'false true false'],
    ['bir piksel kısa', 390, 599, 'false false false'],
  ])('%s: en ve boy ayrı sorulur', async (_, width, height, told) => {
    at(width, height);
    const { getByText } = await render(<Told />);
    expect(getByText(told)).toBeTruthy();
  });

  it('dar kabın içinde en kaba, boy yine ekrana bakar', async () => {
    at(1280, 800);
    const { getByText } = await render(
      <View>
        <ContainerScope reached={['sm']}>
          <Told />
        </ContainerScope>
      </View>,
    );
    expect(getByText('false true false')).toBeTruthy();
  });
});
