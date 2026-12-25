import { Text, View } from 'react-native';
import { render } from '../../test/render.tsx';
import { AppProvider } from '../AppProvider/AppProvider.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { Float, FloatArea } from './float.tsx';

const Ink = () => <Text testID="float">{useTokens().text.default}</Text>;
/** Ekrandaki yazılar, çizim sırasıyla: sonraki öncekinin üstündedir. */
const order = (screen: Awaited<ReturnType<typeof render>>) => screen.getAllByText(/./).map((item) => item.children.join(''));

describe('Float', () => {
  it('parçayı ekranın üstüne çizer: sonradan gelen içerik üstüne binmez', async () => {
    const screen = await render(
      <FloatArea>
        <View>
          <Float>
            <Text>balon</Text>
          </Float>
        </View>
        <Text>sonraki</Text>
      </FloatArea>,
    );
    expect(order(screen)).toEqual(['sonraki', 'balon']);
  });

  it('kaynağının temasını taşır, kaynağı gidince o da gider', async () => {
    const page = (shown: boolean) => (
      <FloatArea>
        <Ink />
        {shown && (
          <AppProvider theme="dark">
            <Float>
              <Ink />
            </Float>
          </AppProvider>
        )}
      </FloatArea>
    );
    const screen = await render(page(true));
    const [outside, inside] = order(screen);
    expect(inside).toBeDefined();
    expect(inside).not.toBe(outside);
    await screen.update(page(false));
    expect(order(screen)).toEqual([outside]);
  });
});
