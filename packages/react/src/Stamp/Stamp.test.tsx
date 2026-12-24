import { userEvent } from 'vitest/browser';
import { cities, cityNames } from '@tofygo/art';
import { stampSizes } from '@tofygo/core';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Stamp } from './Stamp.tsx';

const angleOf = (element: Element) => getComputedStyle(element.querySelector('.tg-stamp__body')!).rotate;

describe('Stamp', () => {
  it('şehrin adıyla okunur, boş yer "eksik" demez', async () => {
    const { container, getByRole, update } = await render(<Stamp city="new-york" />);
    await expect.element(getByRole('img', { name: 'New York stamp' })).toBeVisible();
    await update(<Stamp city="new-york" state="empty" />);
    await expect.element(getByRole('img', { name: 'A space for the New York stamp' })).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('her şehir hep aynı açıyla, en çok 9 derece eğik durur', async () => {
    const { container } = await render(
      <>
        {cityNames.map((city) => (
          <Stamp key={city} city={city} />
        ))}
        <Stamp city="london" size="lg" />
        <Stamp city="london" tilt={40} />
      </>,
    );
    const angles = [...container.querySelectorAll('.tg-stamp')].map(angleOf);
    for (const angle of angles) expect(Math.abs(parseFloat(angle))).toBeLessThanOrEqual(9);
    for (const angle of angles.slice(0, cityNames.length)) expect(Math.abs(parseFloat(angle))).toBeGreaterThanOrEqual(4);
    expect(angles.at(-2)).toBe(angles[cityNames.indexOf('london')]);
    expect(angles.at(-1)).toBe('9deg');
  });

  it('basınca ses ve titreşim ister, şehri duyurur, halka kalkar', async () => {
    const { container, getByRole, onSound, onHaptic } = await render(<Stamp city="london" animated />);
    await expect.poll(() => onSound.mock.calls).toEqual([['stamp']]);
    expect(onHaptic).toHaveBeenCalledExactlyOnceWith('stamp');
    await expect.element(getByRole('status')).toHaveTextContent('London is in your passport.');
    await expect.poll(() => container.querySelector('.tg-stamp__ring')).toBeNull();
  });

  it('dokunuş basışı son hâline getirir, aynı şehirde bir daha oynamaz', async () => {
    const { container, update } = await render(<Stamp city="london" animated />);
    expect(container.querySelector('[data-playing]')).not.toBeNull();
    await userEvent.click(document.body);
    expect(container.querySelector('[data-playing]')).toBeNull();
    await update(<Stamp city="london" />);
    await update(<Stamp city="london" animated />);
    expect(container.querySelector('[data-playing]')).toBeNull();
  });

  it('sessizce duran damga ses istemez; yanında adı yazıyorsa okunmaz', async () => {
    const { container, onSound } = await render(<Stamp city="tokyo" decorative />);
    await expect.poll(() => container.querySelector('[data-ready]')).not.toBeNull();
    expect(container.querySelector('[role=img]')).toBeNull();
    expect(onSound).not.toHaveBeenCalled();
  });

  it('boyları ölçekle aynıdır, dar kapta küçülür', async () => {
    const { getByTestId } = await render(
      <>
        {stampSizes.map((size) => (
          <Stamp key={size} city="rio" size={size} testID={size} />
        ))}
        <div style={{ inlineSize: 80 }}>
          <Stamp city="rio" size="lg" testID="narrow" />
        </div>
      </>,
    );
    const width = (id: string) => getByTestId(id).element().getBoundingClientRect().width;
    expect([...stampSizes, 'narrow'].map(width)).toEqual([96, 160, 240, 80]);
    expect(cities.rio.name).toBe('Rio de Janeiro');
  });
});
