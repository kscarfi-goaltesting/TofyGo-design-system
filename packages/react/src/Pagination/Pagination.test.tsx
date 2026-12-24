import { useState } from 'react';
import { page as view, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { paginationSizes } from '@tofygo/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Pagination } from './Pagination.tsx';

const adult = { audience: 'adult' } as const;
const App = ({ start = 3, onChange }: { start?: number; onChange?: (page: number) => void }) => {
  const [page, setPage] = useState(start);
  return (
    <Pagination
      label="Reports"
      page={page}
      pageCount={12}
      onChange={(next) => {
        setPage(next);
        onChange?.(next);
      }}
    />
  );
};

describe('Pagination', () => {
  afterEach(() => view.viewport(390, 800));

  it('geniş kapta numaralar görünür, bulunulan sayfa işaretlidir', async () => {
    await view.viewport(900, 800);
    const onChange = vi.fn();
    const { getByRole, container } = await render(<App onChange={onChange} />, adult);
    await expect.element(getByRole('navigation', { name: 'Reports: pages' })).toBeVisible();
    await expect.element(getByRole('button', { name: 'Page 3', exact: true })).toHaveAttribute('aria-current', 'page');
    expect(getByRole('listitem').elements()).toHaveLength(6);
    await userEvent.click(getByRole('button', { name: 'Page 5', exact: true }));
    expect(onChange).toHaveBeenLastCalledWith(5);
    await expect.element(getByRole('button', { name: 'Page 5', exact: true })).toHaveAttribute('aria-current', 'page');
    await expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);
    await expectNoAxeProblems(container);
  });

  it('dar kapta "3 / 12" ve iki ok kalır, değişen sayfa duyurulur', async () => {
    const { getByRole, getByText, container } = await render(<App />, adult);
    await expect.element(getByText('3 / 12')).toBeVisible();
    expect(getByRole('listitem').elements()).toHaveLength(0);
    await userEvent.click(getByRole('button', { name: 'Next page' }));
    await expect.element(getByText('4 / 12')).toBeVisible();
    await expect.element(getByRole('status')).toHaveTextContent('Page 4 of 12');
    await expectNoAxeProblems(container);
  });

  it('ilk ve son sayfada ok kapanır ama odağını yitirmez', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(<App start={11} onChange={onChange} />, adult);
    const next = getByRole('button', { name: 'Next page' });
    (next.element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(12);
    await expect.element(next).toHaveAttribute('aria-disabled', 'true');
    await expect.element(next).toHaveFocus();
  });

  it('tek sayfada çizilmez', async () => {
    const { getByRole } = await render(<Pagination label="Reports" page={1} pageCount={1} onChange={() => {}} />, adult);
    await expect.element(getByRole('navigation')).not.toBeInTheDocument();
  });

  it.each(paginationSizes.map((size, index) => [size, [32, 40, 48][index]!] as const))('%s boyu %i px’tir', async (size, height) => {
    await view.viewport(900, 800);
    const { getByRole } = await render(<Pagination label="Reports" size={size} page={1} pageCount={4} onChange={() => {}} />, adult);
    for (const name of ['Page 1', 'Next page']) expect(getByRole('button', { name, exact: true }).element().getBoundingClientRect().height).toBe(height);
  });

  it.each(paginationSizes)('%s boyunda komşu dokunma alanlarının arası en az 8 px’tir', async (size) => {
    await view.viewport(1280, 800);
    const { getByRole } = await render(<Pagination label="Reports" size={size} page={3} pageCount={5} onChange={() => {}} />, adult);
    const areas = getByRole('button')
      .elements()
      .map((button) => {
        const { left, right, width } = button.getBoundingClientRect();
        const grown = Math.max(0, parseFloat(getComputedStyle(button, '::after').width) - width) / 2;
        return { left: left - grown, right: right + grown };
      });
    expect(areas).toHaveLength(7);
    for (const [index, area] of areas.slice(1).entries()) {
      expect(area.right - area.left).toBeGreaterThanOrEqual(48);
      expect(area.left - areas[index]!.right).toBeGreaterThanOrEqual(8);
    }
  });
});
