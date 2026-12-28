import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { LearningImage } from './LearningImage.tsx';

const dot = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="4" height="3"/%3E';

describe('LearningImage', () => {
  it('görsel ile cümle bir bütündür, ikisi de okunur', async () => {
    const { getByRole, getByText, container } = await render(<LearningImage source={dot} alt="A glass house full of plants" caption="The sun warms the air inside." />);
    await expect.element(getByRole('figure')).toBeVisible();
    await expect.element(getByRole('img', { name: 'A glass house full of plants' })).toBeInTheDocument();
    await expect.element(getByText('The sun warms the air inside.')).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('kelime ve sahne çizimi adını verilen anlatımdan alır, kelimeyi söylemez', async () => {
    const { getByRole, update } = await render(<LearningImage word="umbrella" alt="Something for rainy days" />);
    await expect.element(getByRole('img', { name: 'Something for rainy days' })).toBeVisible();
    expect(getByRole('figure').element().textContent).not.toContain('mbrella');
    await update(<LearningImage scene="london" alt="A rainy street" />);
    await expect.element(getByRole('img', { name: 'A rainy street' })).toBeVisible();
  });

  it('görselin yeri yüklenmeden önce ayrılır', async () => {
    const { container } = await render(
      <div style={{ width: 320 }}>
        <LearningImage source="slow.webp" alt="A train" />
      </div>,
    );
    expect(container.querySelector('.ds-image')!.getBoundingClientRect().height).toBe(240);
  });

  it('görsel yoksa yerinde anlatımı yazar', async () => {
    const { getByText } = await render(<LearningImage source="" alt="Rooms under the ground" />);
    await expect.element(getByText('Rooms under the ground')).toBeVisible();
  });

  it('boyunu aşmaz, dar kabı doldurur', async () => {
    const { container, update } = await render(<LearningImage size="md" source={dot} alt="A train" />);
    const width = () => container.querySelector('figure')!.getBoundingClientRect().width;
    expect(width()).toBe(280);
    await update(
      <div style={{ width: 200 }}>
        <LearningImage size="md" source={dot} alt="A train" />
      </div>,
    );
    expect(width()).toBe(200);
  });

  it('yanındaki daha uzun olsa da cümle görselin hemen altında durur', async () => {
    const { container } = await render(
      <div style={{ display: 'grid', gridTemplateRows: '600px', inlineSize: 280 }}>
        <LearningImage size="md" source={dot} alt="A train" caption="The train is long." />
      </div>,
    );
    const [picture, caption] = ['.ds-image', 'figcaption'].map((part) => container.querySelector(part)!.getBoundingClientRect());
    expect(caption!.top - picture!.bottom).toBe(16);
  });
});
