import { describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { Surface } from '../Surface/Surface.tsx';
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

  it('ekranın başlığı 600 px\'te, bölüm başlığı 840 px\'te büyür', async () => {
    const at = (width: number) => (
      <div style={{ inlineSize: width }}>
        <Surface>
          <Heading level={1}>screen</Heading>
          <Heading level={2}>section</Heading>
        </Surface>
      </div>
    );
    const { getByText, update } = await render(at(590));
    const sizes = () => ['screen', 'section'].map((name) => px(getByText(name).element()));
    const [screen, section] = sizes() as [number, number];
    await update(at(700));
    expect(sizes()[0]).toBeGreaterThan(screen);
    expect(sizes()[1]).toBe(section);
    await update(at(900));
    expect(sizes()[1]).toBeGreaterThan(section);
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

  it('dar telefonda yüzde 200 yazıda kelime ortadan bölünmez', async () => {
    document.documentElement.style.fontSize = '200%';
    try {
      const { getByRole } = await render(
        <div style={{ inlineSize: 320 }}>
          <Surface padding="lg">
            <Heading level={1}>My passport</Heading>
          </Surface>
        </div>,
      );
      const text = getByRole('heading').element().querySelector('.ds-whole')!;
      const word = document.createRange();
      word.setStart(text.firstChild!, 'My '.length);
      word.setEnd(text.firstChild!, 'My passport'.length);
      expect(word.getClientRects()).toHaveLength(1);
      expect(px(text)).toBeGreaterThan(36);
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });
});
