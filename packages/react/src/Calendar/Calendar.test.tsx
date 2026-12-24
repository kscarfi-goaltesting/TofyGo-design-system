import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { today } from '@tofygo/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Calendar } from './Calendar.tsx';

const adult = { audience: 'adult' } as const;
const still = (container: Element) => expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);

describe('Calendar', () => {
  afterEach(() => page.viewport(390, 800));

  it('geniş kapta hafta pazartesi başlar, gün kutusu 48 px’tir ve basınca seçilir', async () => {
    await page.viewport(900, 800);
    const onChange = vi.fn();
    const { container, getByRole, onSound } = await render(<Calendar label="Report day" defaultValue="2026-12-17" onChange={onChange} />, adult);
    expect([...container.querySelectorAll('th')].map((each) => each.textContent)).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
    const day = getByRole('button', { name: /December 21, 2026/ });
    expect(day.element().getBoundingClientRect()).toMatchObject({ width: 48, height: 48 });
    await userEvent.click(day);
    expect(onChange).toHaveBeenCalledExactlyOnceWith('2026-12-21');
    expect(onSound).toHaveBeenLastCalledWith('select');
    await expect.element(getByRole('gridcell', { selected: true })).toHaveTextContent('21');
    await still(container);
    await expectNoAxeProblems(container);
  });

  it('klavyeyle gezilir, ay değişince odak yeni ayın gününde kalır', async () => {
    await page.viewport(900, 800);
    const onChange = vi.fn();
    const { getByRole } = await render(<Calendar label="Report day" defaultValue="2026-12-31" onChange={onChange} />, adult);
    (getByRole('button', { name: /December 31, 2026/ }).element() as HTMLElement).focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect.element(getByRole('heading', { name: 'January 2027' })).toBeVisible();
    await expect.element(getByRole('button', { name: /January 1, 2027/ })).toHaveFocus();
    await userEvent.keyboard('{PageDown}');
    await expect.element(getByRole('button', { name: /February 1, 2027/ })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenLastCalledWith('2027-02-01');
  });

  it('oklar ayı değiştirir ve sınırda durur', async () => {
    await page.viewport(900, 800);
    const { getByRole } = await render(<Calendar label="Report day" defaultValue="2026-12-17" min="2026-12-05" max="2027-01-10" />, adult);
    await expect.element(getByRole('button', { name: 'Previous month' })).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(getByRole('button', { name: 'Next month' }));
    await expect.element(getByRole('heading', { name: 'January 2027' })).toBeVisible();
    await expect.element(getByRole('button', { name: 'Next month' })).toHaveAttribute('aria-disabled', 'true');
  });

  it.each([900, 340])('seçilemeyen gün seçilmez, nedeni yazar (%i px)', async (width) => {
    await page.viewport(width, 900);
    const onChange = vi.fn();
    const { getByRole, getByText } = await render(<Calendar label="Lesson day" defaultValue="2026-12-17" isUnavailable={(day) => day === '2026-12-18'} onChange={onChange} />, adult);
    await userEvent.click(getByRole('button', { name: /December 18, 2026/ }), { force: true });
    await expect.element(getByText('This day is not available.')).toBeVisible();
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.click(getByRole('button', { name: /December 16, 2026/ }));
    expect(onChange).toHaveBeenCalledExactlyOnceWith('2026-12-16');
    await expect.element(getByText('This day is not available.')).not.toBeInTheDocument();
  });

  it('dar kapta yıl, ay ve gün ayrı seçilir; odak sıradaki parçaya geçer', async () => {
    const onChange = vi.fn();
    const { container, getByRole } = await render(<Calendar label="Report day" defaultValue="2026-12-31" onChange={onChange} />, adult);
    await page.viewport(340, 900);
    await expect.element(getByRole('radio', { name: 'Year' })).toBeInTheDocument();
    await userEvent.click(page.elementLocator(getByRole('radio', { name: 'Year' }).element().closest('label')!));
    await userEvent.click(getByRole('button', { name: '2027' }));
    await expect.element(getByRole('radio', { name: 'Month' })).toBeChecked();
    await expect.element(getByRole('button', { name: 'December 2027' })).toHaveFocus();
    await userEvent.click(getByRole('button', { name: 'February 2027' }));
    await expect.element(getByRole('button', { name: /February 28, 2027/ })).toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.keyboard('{ArrowLeft}{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('2027-02-27');
    await still(container);
    await expectNoAxeProblems(container);
  });

  it('bugün kelimesiyle belli olur, okunur da', async () => {
    await page.viewport(340, 900);
    const { container, getByRole } = await render(<Calendar label="Report day" defaultValue={today()} />, adult);
    await expect.element(getByRole('button', { name: /, Today$/ })).toHaveAttribute('aria-pressed', 'true');
    expect(getComputedStyle(container.querySelector('.tg-calendar__word')!, '::before').content).toBe('"Today"');
  });

  it('değer dışarıdan değişince o aya geçer', async () => {
    const { getByRole, update } = await render(<Calendar label="Report day" value="2026-12-17" />, adult);
    await update(<Calendar label="Report day" value="2027-03-02" />);
    await expect.element(getByRole('heading', { name: 'March 2027' })).toBeVisible();
  });
});
