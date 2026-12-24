import { imageRatios } from '@tofygo/core';
import { describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { Text } from '../Text/Text.tsx';
import { AspectRatio } from './AspectRatio.tsx';

describe('AspectRatio', () => {
  it('dört oranı da korur', async () => {
    const { getByTestId } = await render(imageRatios.map((ratio) => <AspectRatio key={ratio} ratio={ratio} testID={ratio}><Card>Go</Card></AspectRatio>));
    for (const ratio of imageRatios) {
      const [across, down] = ratio.split(':').map(Number) as [number, number];
      const { width, height } = getByTestId(ratio).element().getBoundingClientRect();
      expect(width / height).toBeCloseTo(across / down, 1);
    }
  });

  it('içindeki parça kabı doldurur', async () => {
    const { getByTestId } = await render(<AspectRatio testID="box"><Card testID="card">Go</Card></AspectRatio>);
    expect(getByTestId('card').element().getBoundingClientRect().height).toBeCloseTo(getByTestId('box').element().getBoundingClientRect().height, 0);
  });

  it('uzun yazı kesilmez, kap uzar', async () => {
    const { getByTestId } = await render(
      <div style={{ width: 160 }}>
        <AspectRatio ratio="16:9" testID="box">
          <Text testID="text">You put your clothes in it when you go on a long trip by train.</Text>
        </AspectRatio>
      </div>,
    );
    const box = getByTestId('box').element().getBoundingClientRect();
    expect(box.height).toBeGreaterThan(90);
    expect(box.height).toBeGreaterThanOrEqual(getByTestId('text').element().getBoundingClientRect().height);
  });
});
