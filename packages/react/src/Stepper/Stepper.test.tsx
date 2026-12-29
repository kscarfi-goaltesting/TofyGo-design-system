import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Stepper } from './Stepper.tsx';

const steps = [
  { id: 'class', label: 'Name your class', description: 'Example: Class 4B' },
  { id: 'children', label: 'Add the children' },
  { id: 'letter', label: 'Print the letter' },
];

afterEach(async () => {
  document.documentElement.style.fontSize = '';
  await page.viewport(390, 800);
});

describe('Stepper', () => {
  it('adımlar sıralı bir listedir; bulunulan adım işaretlidir', async () => {
    const { getByRole, container } = await render(<Stepper label="Set up" steps={steps} current="children" />);
    await expect.element(getByRole('list', { name: 'Set up' })).toBeVisible();
    const items = getByRole('listitem');
    await expect.element(items.nth(1)).toHaveAttribute('aria-current', 'step');
    const words = (index: number) => items.nth(index).element().querySelector('.ds-stepper__text')!.textContent;
    expect([words(0), words(1), words(2)]).toEqual(['Step 1 of 3Name your classExample: Class 4BDone', 'Step 2 of 3Add the childrenYou are here', 'Step 3 of 3Print the letterLater']);
    await expectNoAxeProblems(container);
  });

  it('dar kapta yalnızca bulunulan adımın adı görünür, geniş kapta hepsi', async () => {
    const { getByText } = await render(<Stepper label="Set up" steps={steps} current="children" />);
    const width = (text: string) => getByText(text).element().closest('.ds-stepper__text')!.getBoundingClientRect().width;
    expect(width('Add the children')).toBeGreaterThan(100);
    expect(width('Print the letter')).toBeLessThanOrEqual(1);
    await page.viewport(1024, 768);
    await expect.poll(() => width('Print the letter')).toBeGreaterThan(100);
  });

  it('büyük yazıda daire yazıyla birlikte büyür, ovalleşmez', async () => {
    document.documentElement.style.fontSize = '200%';
    const { container } = await render(
      <>
        <Stepper label="Set up" steps={steps} current="children" />
        <Stepper label="Set up" steps={steps} current="children" size="lg" />
      </>,
    );
    const circles = [...container.querySelectorAll('.ds-stepper__circle')].map((circle) => circle.getBoundingClientRect());
    expect(circles).toHaveLength(6);
    for (const { width, height } of circles) expect(Math.abs(width - height)).toBeLessThan(0.5);
  });

  it('hepsi bitince son adımda "Done" yazar', async () => {
    const { getByText, container } = await render(<Stepper label="Set up" steps={steps} current="letter" done />);
    await expect.element(getByText('Done').last()).toBeVisible();
    expect(container.querySelectorAll('[data-state="done"]')).toHaveLength(3);
    expect(container.querySelector('[aria-current]')).toBeNull();
  });

  it('adların sığıp sığmadığına pencere değil adımların kendi eni karar verir', async () => {
    await page.viewport(1280, 800);
    const { getByText, update } = await render(
      <div style={{ inlineSize: 420 }}>
        <Stepper label="Set up" steps={steps} current="children" />
      </div>,
    );
    const width = (text: string) => getByText(text).element().closest('.ds-stepper__text')!.getBoundingClientRect().width;
    expect(width('Print the letter')).toBeLessThanOrEqual(1);
    await update(
      <div style={{ inlineSize: 700 }}>
        <Stepper label="Set up" steps={steps} current="children" />
      </div>,
    );
    await expect.poll(() => width('Print the letter')).toBeGreaterThan(100);
  });

  it('dikeyde adımlar alt alta dizilir; dar ekranda her adımın adı ve açıklaması görünür', async () => {
    await page.viewport(320, 800);
    const { getByText, container } = await render(<Stepper label="Set up" steps={steps} current="children" orientation="vertical" />);
    for (const text of ['Name your class', 'Example: Class 4B', 'Add the children', 'Print the letter']) expect(getByText(text, { exact: true }).element().getBoundingClientRect().width, text).toBeGreaterThan(50);
    const tops = [...container.querySelectorAll('.ds-stepper__circle')].map((circle) => circle.getBoundingClientRect().top);
    expect(tops).toEqual([...tops].sort((a, b) => a - b));
    expect(new Set(tops).size).toBe(steps.length);
    // Çizgi iki dairenin arasındadır, son adımın çizgisi yoktur.
    expect(container.querySelectorAll('.ds-stepper__line')).toHaveLength(steps.length - 1);
    const [first, second] = container.querySelectorAll('.ds-stepper__circle');
    const line = container.querySelector('.ds-stepper__line')!.getBoundingClientRect();
    expect(line.top).toBeGreaterThanOrEqual(first!.getBoundingClientRect().bottom);
    expect(line.bottom).toBeLessThanOrEqual(second!.getBoundingClientRect().top);
    await expectNoAxeProblems(container);
  });
});
