import { imageRatios } from '@ds/core';
import { describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { AspectRatio } from './AspectRatio.tsx';

describe('AspectRatio', () => {
  it('bütün oranları korur', async () => {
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

  it('komşusu uzunken de oranını korur', async () => {
    const tall = <div style={{ height: 600 }} />;
    const { getByTestId } = await render(
      <div style={{ width: 400 }}>
        <Grid itemWidth="sm">
          <AspectRatio ratio="16:9" testID="in-grid"><Card>Go</Card></AspectRatio>
          {tall}
        </Grid>
        <Stack direction="horizontal" align="stretch">
          <AspectRatio ratio="16:9" testID="in-row"><Card>Go</Card></AspectRatio>
          {tall}
        </Stack>
      </div>,
    );
    for (const place of ['in-grid', 'in-row']) {
      const { width, height } = getByTestId(place).element().getBoundingClientRect();
      expect(width / height).toBeCloseTo(16 / 9, 1);
    }
  });

  it('uzun yazı kesilmez, kap uzar', async () => {
    const { getByTestId } = await render(
      <div style={{ width: 160 }}>
        <AspectRatio ratio="16:9" testID="box">
          <Text testID="text">You put your clothes in it when you go on a long trip by train, by boat or by plane, and you take it home again.</Text>
        </AspectRatio>
      </div>,
    );
    const box = getByTestId('box').element().getBoundingClientRect();
    expect(box.height).toBeGreaterThan(90);
    expect(box.height).toBeGreaterThanOrEqual(getByTestId('text').element().getBoundingClientRect().height);
  });
});
