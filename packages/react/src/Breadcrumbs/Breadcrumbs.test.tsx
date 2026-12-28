import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Breadcrumbs } from './Breadcrumbs.tsx';

const items = ['Reports', 'Class 4B', 'Deniz'].map((label) => ({ id: label, label }));
const long = ['Schools', 'Grade 4', 'Class 4B', 'Reports', 'Deniz'].map((label) => ({ id: label, label }));
const adult = { audience: 'adult' } as const;

describe('Breadcrumbs', () => {
  beforeEach(() => page.viewport(1024, 768));
  afterEach(() => page.viewport(414, 896));

  it('sıralı bir yoldur; son sayfa bulunulan yerdir ve basılmaz', async () => {
    const onPress = vi.fn();
    const { getByRole, container } = await render(<Breadcrumbs items={items} onPress={onPress} />, adult);
    await expect.element(getByRole('navigation', { name: 'Where you are' })).toBeVisible();
    expect(container.querySelector('ol')!.children).toHaveLength(3);
    expect(container.querySelector('[aria-current=page]')).toHaveTextContent('Deniz');
    expect(getByRole('button').elements()).toHaveLength(2);
    await userEvent.click(getByRole('button', { name: 'Class 4B' }));
    expect(onPress.mock.calls).toEqual([['Class 4B']]);
    for (const button of container.querySelectorAll('button')) expect(touchSize(button).height).toBeGreaterThanOrEqual(48);
    await expectNoAxeProblems(container);
  });

  it('adresi olan sayfa bağlantıdır, adresi ve işi olmayan yalnızca yazıdır', async () => {
    const { getByRole, update } = await render(<Breadcrumbs items={items.map((item) => ({ ...item, href: `#${item.id}` }))} />, adult);
    await expect.element(getByRole('link', { name: 'Reports' })).toHaveAttribute('href', '#Reports');
    expect(getByRole('link').elements()).toHaveLength(2);
    await update(<Breadcrumbs items={items} />);
    expect(getByRole('link').elements()).toHaveLength(0);
    expect(getByRole('button').elements()).toHaveLength(0);
  });

  it('dar kapta yalnızca bir üst sayfa görünür', async () => {
    await page.viewport(390, 800);
    const { getByRole, container } = await render(<Breadcrumbs items={long} onPress={() => {}} />, adult);
    await expect.element(getByRole('button')).toHaveTextContent('Reports');
    expect([...container.querySelectorAll('li')].filter((item) => item.getClientRects().length > 0)).toHaveLength(1);
    await expectNoAxeProblems(container);
  });

  it('odak halkası iki yanındaki okların üstüne binmez', async () => {
    const { container } = await render(<Breadcrumbs items={long} onPress={() => {}} />, adult);
    const arrows = [...container.querySelectorAll('.ds-breadcrumbs__arrow')].map((arrow) => arrow.getBoundingClientRect());
    for (const button of container.querySelectorAll('button')) {
      await userEvent.tab();
      expect(document.activeElement).toBe(button);
      const { outlineWidth, outlineOffset } = getComputedStyle(button);
      const spill = parseFloat(outlineWidth) + parseFloat(outlineOffset);
      const { left, right } = button.getBoundingClientRect();
      expect(parseFloat(outlineWidth)).toBeGreaterThan(0);
      for (const arrow of arrows) expect(right + spill <= arrow.left + 0.5 || left - spill >= arrow.right - 0.5).toBe(true);
    }
  });

  it('uzun yolda aradaki sayfalar butonla açılır, odak ilk açılana geçer', async () => {
    const { getByRole } = await render(<Breadcrumbs items={long} onPress={() => {}} />, adult);
    expect(getByRole('button', { name: 'Grade 4' }).elements()).toHaveLength(0);
    await userEvent.click(getByRole('button', { name: 'Show the pages in between' }));
    await expect.element(getByRole('button', { name: 'Grade 4' })).toHaveFocus();
    await expect.element(getByRole('button', { name: 'Class 4B' })).toBeVisible();
  });
});
