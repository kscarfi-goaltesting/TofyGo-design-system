import { render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { Text } from '../Text/Text.tsx';
import { AspectRatio } from './AspectRatio.tsx';

describe('AspectRatio', () => {
  it('yüksekliği genişliğin oranı kadardır', async () => {
    const { getByTestId } = await render(
      <AspectRatio ratio="16:9" testID="box">
        <Text>Go</Text>
      </AspectRatio>,
    );
    const box = getByTestId('box');
    // Dıştaki kutu ızgarada komşusuyla uzayabilir; oran bu yüzden içteki çerçevededir.
    const [frame] = box.children as (typeof box)[];
    const [spacer] = frame!.children;
    expect(spacer).toHaveStyle({ paddingBottom: '56.25%' });
  });

  it('içindeki kart kabı doldurur', async () => {
    const { getByTestId } = await render(
      <AspectRatio>
        <Card testID="card">
          <Text>Go</Text>
        </Card>
      </AspectRatio>,
    );
    expect(getByTestId('card')).toHaveStyle({ flex: 1 });
  });
});
