import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { today } from '@ds/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Calendar } from './Calendar.tsx';

const adult = { audience: 'adult' } as const;
const still = (container: Element) => expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);

describe('Calendar', () => {
  afterEach(() => page.viewport(390, 800));

  it('geniş kapta hafta pazartesi başlar, gün kutusu 48 px’tir ve basınca seçilir', async () => {
    await page.viewport(900, 800);
    const onChange = vi.fn();
    const { container, getByRole, play } = await render(<Calendar label="Report day" defaultValue="2026-12-17" onChange={onChange} />, adult);
    expect([...container.querySelectorAll('th')].map((each) => each.textContent)).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
    const day = getByRole('button', { name: /December 21, 2026/ });
    expect(day.element().getBoundingClientRect()).toMatchObject({ width: 48, height: 48 });
    await userEvent.click(day);
    expect(onChange).toHaveBeenCalledExactlyOnceWith('2026-12-21');
    expect(play).toHaveBeenLastCalledWith('select');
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

  it.each([900, 300])('seçilemeyen gün seçilmez, nedeni yazar (%i px)', async (width) => {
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
    await page.viewport(300, 900);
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

  it.each(['md', 'lg'] as const)('360 px telefonda da yedi sütundur, bitişik kutular en az 48 × 48 px kalır ve sayfa yana kaymaz (%s)', async (size) => {
    await page.viewport(360, 900);
    const { container, getByRole } = await render(
      <div style={{ padding: 24 }}>
        <Calendar label="Report day" size={size} defaultValue="2026-12-17" />
      </div>,
      adult,
    );
    expect(container.querySelectorAll('th')).toHaveLength(7);
    const [day, next] = [/December 17, 2026/, /December 18, 2026/].map((name) => getByRole('button', { name }).element().getBoundingClientRect()) as [DOMRect, DOMRect];
    expect(day.width).toBeGreaterThanOrEqual(48);
    expect(day.height).toBeGreaterThanOrEqual(48);
    expect(next.left).toBeCloseTo(day.right, 1);
    expect(document.documentElement.scrollWidth).toBe(360);
  });

  it('`lg` kutusu dar kapta eniyle birlikte kısalır, geniş kapta 56 px’tir', async () => {
    await page.viewport(390, 900);
    const { getByRole } = await render(
      <div style={{ paddingInline: 24 }}>
        <Calendar label="Report day" size="lg" defaultValue="2026-12-17" />
      </div>,
      adult,
    );
    const box = () => getByRole('button', { name: /December 17, 2026/ }).element().getBoundingClientRect();
    expect(box().width).toBeLessThan(50);
    expect(box().height).toBeCloseTo(box().width, 0);
    await page.viewport(900, 900);
    await expect.poll(() => [box().width, box().height].map(Math.round)).toEqual([56, 56]);
  });

  it('yedi gün sığmayan kapta günün adı sayının altında yazar', async () => {
    await page.viewport(303, 900);
    const { container, getByRole } = await render(<Calendar label="Report day" defaultValue="2026-12-17" />, adult);
    expect(container.querySelectorAll('th')).toHaveLength(0);
    await expect.element(getByRole('button', { name: /December 17, 2026/ })).toBeVisible();
    expect([...container.querySelectorAll('.ds-calendar__name')].slice(0, 3).map((each) => getComputedStyle(each, '::before').content)).toEqual(['"Tue"', '"Wed"', '"Thu"']);
  });

  it.each([360, 280])('iki kat yazıda gün, ay ve başlık adı bölünmez, kutusundan taşmaz (%i px)', async (width) => {
    await page.viewport(width, 1200);
    document.documentElement.style.fontSize = '200%';
    try {
      const { container, getByRole } = await render(<Calendar label="Report day" defaultValue="2026-09-16" />, adult);
      const words = () => {
        const range = document.createRange();
        const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
        const broken: string[] = [];
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          for (const { 0: word, index } of node.textContent!.matchAll(/\p{L}+/gu)) {
            range.setStart(node, index);
            range.setEnd(node, index + word.length);
            const lines = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)));
            if (lines.size > 1) broken.push(word);
          }
        }
        return broken;
      };
      await document.fonts.ready;
      expect(words()).toEqual([]);
      if (width === 280) {
        await userEvent.click(page.elementLocator(getByRole('radio', { name: 'Month' }).element().closest('label')!));
        await still(container);
        const wide = [...container.querySelectorAll('.ds-calendar__day .ds-whole')].filter((each) => each.getBoundingClientRect().width > each.closest('button')!.getBoundingClientRect().width);
        expect(wide.map((each) => each.textContent)).toEqual([]);
      }
      expect(document.documentElement.scrollWidth).toBe(width);
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it.each([900, 300])('bugünün kelimesi hücrede değil adındadır, hücrede çerçeve ve nokta kalır (%i px)', async (width) => {
    await page.viewport(width, 900);
    const { container, getByRole } = await render(<Calendar label="Report day" />, adult);
    await expect.element(getByRole('button', { name: /Today/ })).toHaveTextContent(String(Number(today().slice(8))));
    expect(container.textContent).not.toContain('Today');
    expect(container.querySelectorAll('.ds-calendar__today')).toHaveLength(1);
  });

  it('değer dışarıdan değişince o aya geçer', async () => {
    const { getByRole, update } = await render(<Calendar label="Report day" value="2026-12-17" />, adult);
    await update(<Calendar label="Report day" value="2027-03-02" />);
    await expect.element(getByRole('heading', { name: 'March 2027' })).toBeVisible();
  });
});
