import { userEvent } from 'vitest/browser';
import { cityNames, type CityName } from '@ds/art';
import { isDrawnCity, stampSizes } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Stamp } from './Stamp.tsx';

/** Damganın çizimi ağdan gelir: test onu bekletebilir. */
const network = vi.hoisted(() => ({ open: Promise.resolve() as Promise<void> }));
vi.mock('@ds/art', async (original) => {
  const art = await original<typeof import('@ds/art')>();
  return { ...art, loadStamp: (city: Parameters<typeof art.loadStamp>[0]) => network.open.then(() => art.loadStamp(city)) };
});

const angleOf = (element: Element) => getComputedStyle(element.querySelector('.ds-stamp__body')!).rotate;

describe('Stamp', () => {
  it('şehrin adıyla okunur, boş yer "eksik" demez', async () => {
    const { container, getByRole, update } = await render(<Stamp city="new-york" />);
    await expect.element(getByRole('img', { name: 'New York stamp' })).toBeVisible();
    await update(<Stamp city="new-york" state="empty" />);
    await expect.element(getByRole('img', { name: 'A space for the New York stamp' })).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('her şehir hep aynı açıyla, en çok 9 derece eğik durur', async () => {
    // Hiç şehir çizmeyen markada da damga vardır, içinde yerin adı yazar.
    const all: readonly CityName[] = cityNames.length > 0 ? cityNames : ['london' as CityName];
    const { container } = await render(
      <>
        {all.map((city) => (
          <Stamp key={city} city={city} />
        ))}
        <Stamp city="london" size="lg" />
        <Stamp city="london" tilt={40} />
      </>,
    );
    const angles = [...container.querySelectorAll('.ds-stamp')].map(angleOf);
    for (const angle of angles) expect(Math.abs(parseFloat(angle))).toBeLessThanOrEqual(9);
    for (const angle of angles.slice(0, all.length)) expect(Math.abs(parseFloat(angle))).toBeGreaterThanOrEqual(4);
    expect(angles.at(-2)).toBe(angles[all.indexOf('london')]);
    expect(angles.at(-1)).toBe('9deg');
  });

  it('mürekkep: az basılan iz dokulu, çok basılan dolu durur; dokunun üstüne dolusu basıldığı kadar iner', async () => {
    const layers = async (ink?: number) => {
      const { container, unmount } = await render(<Stamp city="london" ink={ink} />);
      const prints = () => [...container.querySelectorAll<HTMLElement>('.ds-stamp__print')];
      await expect.poll(() => prints().every((print) => 'ready' in print.dataset)).toBe(true);
      const found = prints().map((print) => print.style.opacity);
      await unmount();
      return found;
    };
    expect(await layers()).toEqual(['']);
    expect(await layers(0)).toEqual(['']);
    expect(await layers(1)).toEqual(['']);
    // Adı yazılan damganın dokusu yoktur, mürekkebi değişmez.
    expect(await layers(0.4)).toEqual(isDrawnCity('london') ? ['', '0.4'] : ['']);
  });

  it('markanın çizmediği yerin damgasında adı yazar, ad çerçeveye sığar', async () => {
    const { container, getByRole, update } = await render(<Stamp city={'new-carthage' as CityName} size="xl" />);
    await expect.element(getByRole('img', { name: 'New Carthage stamp' })).toBeVisible();
    await document.fonts.ready;
    for (const city of ['new-carthage', 'ankara', 'constantinople', 'san-pedro-de-atacama', 'llanfairpwllgwyngyll']) {
      await update(<Stamp city={city as CityName} size="xl" />);
      const frame = container.querySelector<SVGPathElement>('.ds-stamp__print path + path')!;
      const lines = [...container.querySelectorAll<SVGTextElement>('.ds-stamp__print text')];
      expect(lines.map(({ textContent }) => textContent).join(' ').toLowerCase()).toBe(city.replaceAll('-', ' '));
      for (const { x, y, width, height } of lines.map((line) => line.getBBox()))
        for (const [left, top] of [[x, y + height * 0.2], [x + width, y + height * 0.2], [x, y + height * 0.8], [x + width, y + height * 0.8]] as const)
          expect(frame.isPointInFill(new DOMPoint(left, top).matrixTransform(frame.transform.baseVal.consolidate()!.matrix.inverse())), `${city}: ${left}, ${top}`).toBe(true);
    }
    await update(<Stamp city={'ankara' as CityName} animated />);
    await expect.poll(() => container.querySelector('.ds-stamp__ring')).toBeNull();
    expect(getComputedStyle(container.querySelector('.ds-stamp__place')!).opacity).toBe('0');
    await expectNoAxeProblems(container);
  });

  it('basınca ses ve titreşim ister, şehri duyurur, halka kalkar', async () => {
    const { container, getByRole, play } = await render(<Stamp city="london" animated />);
    await expect.poll(() => play.mock.calls).toEqual([['stamp']]);
    await expect.element(getByRole('status')).toHaveTextContent('London is in your passport.');
    await expect.poll(() => container.querySelector('.ds-stamp__ring')).toBeNull();
  });

  it.skipIf(!isDrawnCity('cairo'))('boş yer, damganın çizimi inene kadar durur; baştan basılı duran damga boş yer göstermez', async () => {
    let arrive = () => {};
    network.open = new Promise((resolve) => (arrive = resolve));
    const { container, update } = await render(<Stamp city="cairo" />);
    const place = () => container.querySelector('.ds-stamp__place');
    expect(place()).toBeNull();
    await update(<Stamp city="cairo" state="empty" />);
    await update(<Stamp city="cairo" />);
    expect(container.querySelector('[data-ready]')).toBeNull();
    expect(getComputedStyle(place()!).opacity).toBe('1');
    arrive();
    await expect.poll(() => container.querySelector('[data-ready]')).not.toBeNull();
    await expect.poll(() => getComputedStyle(place()!).opacity).toBe('0');
  });

  it('basılan damganın altındaki boş yer hareket bitince yeniden belirmez', async () => {
    const { container } = await render(<Stamp city="lisbon" animated />);
    await expect.poll(() => container.querySelector('.ds-stamp__ring')).toBeNull();
    const place = container.querySelector('.ds-stamp__place')!;
    expect(place.getAnimations()).toEqual([]);
    expect(getComputedStyle(place).opacity).toBe('0');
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
    const { container, play } = await render(<Stamp city="tokyo" decorative />);
    await expect.poll(() => container.querySelector('[data-ready]')).not.toBeNull();
    expect(container.querySelector('[role=img]')).toBeNull();
    expect(play).not.toHaveBeenCalled();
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
  });
});
