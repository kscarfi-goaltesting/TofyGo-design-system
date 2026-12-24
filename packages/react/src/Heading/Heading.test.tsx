import { describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { Heading } from './Heading.tsx';

const px = (element: Element) => parseFloat(getComputedStyle(element).fontSize);

describe('Heading', () => {
  it('düzey ile görünen boy ayrıdır', async () => {
    const { getByRole } = await render(
      <Heading level={3} size="display">
        Where to today?
      </Heading>,
    );
    await expect.element(getByRole('heading', { level: 3 })).toHaveAttribute('data-size', 'display');
  });

  it('boyu ekrana değil kabına bakar', async () => {
    const { getByText } = await render(
      <div style={{ inlineSize: 1200 }}>
        <Heading level={1}>wide</Heading>
        <div style={{ inlineSize: 320 }}>
          <Card>
            <Heading level={2} size="display">
              narrow
            </Heading>
          </Card>
        </div>
      </div>,
    );
    expect(px(getByText('wide').element())).toBeGreaterThanOrEqual(px(getByText('narrow').element()));
  });

  it('uzun kelime dar kabı taşırmaz', async () => {
    const { getByTestId } = await render(
      <div style={{ inlineSize: 200 }}>
        <Heading level={1} testID="long">
          Supercalifragilistic
        </Heading>
      </div>,
    );
    const heading = getByTestId('long').element();
    expect(heading.scrollWidth).toBeLessThanOrEqual(heading.clientWidth);
  });
});
