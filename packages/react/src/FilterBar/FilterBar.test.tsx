import { afterEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { FilterIcon } from '@ds/icons';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { FilterBar, type FilterBarProps } from './FilterBar.tsx';

const adult = { audience: 'adult' } as const;
const filters: FilterBarProps['filters'] = [
  { id: 'class', label: 'Class', multiple: true, options: ['3A', '3B', '4A'].map((name) => ({ value: name, label: `Class ${name}` })) },
  { id: 'week', label: 'Week', options: [{ value: 'this', label: 'This week' }, { value: 'last', label: 'Last week' }] },
];
const bar = (props: Partial<FilterBarProps> = {}) => <FilterBar label="Filter reports" filters={filters} {...props} />;

describe('FilterBar', () => {
  afterEach(() => page.viewport(390, 800));

  it('çok seçimde liste açık kalır, seçilenler butonun üstünde yazar; seçim hemen uygulanır', async () => {
    await page.viewport(1024, 800);
    const onChange = vi.fn();
    const { getByRole } = await render(bar({ onChange }), adult);
    await getByRole('button', { name: 'Class', exact: true }).click();
    await getByRole('option', { name: 'Class 3A' }).click();
    await getByRole('option', { name: 'Class 4A' }).click();
    expect(onChange.mock.calls.map(([value]) => value)).toEqual([{ class: ['3A'] }, { class: ['3A', '4A'] }]);
    await userEvent.keyboard('{Escape}');
    await expect.element(getByRole('button', { name: 'Class: Class 3A, 1 more' })).toHaveFocus();
  });

  it('tek seçimde liste kapanır, seçili satıra yeniden basmak seçimi kaldırır', async () => {
    await page.viewport(1024, 800);
    const onChange = vi.fn();
    const { getByRole } = await render(bar({ onChange }), adult);
    await getByRole('button', { name: 'Week', exact: true }).click();
    await getByRole('option', { name: 'Last week' }).click();
    await getByRole('button', { name: 'Week: Last week' }).click();
    await getByRole('option', { name: 'Last week' }).click();
    expect(onChange.mock.calls.map(([value]) => value)).toEqual([{ week: ['last'] }, {}]);
  });

  it('"Clear all" yeri baştan ayrılmış durur; basınca hepsi boşalır, odak ilk süzgece geçer ve söylenir', async () => {
    await page.viewport(1024, 800);
    const { getByRole, container, getByText, update } = await render(bar(), adult);
    const height = container.querySelector('.ds-filter-bar')!.getBoundingClientRect().height;
    // Sonuç yazmıyorken de tek satırdır: ayrılan yer yeni bir satır açmaz.
    expect(height).toBe(getByRole('button', { name: 'Class', exact: true }).element().getBoundingClientRect().height);
    expect(container.querySelector('.ds-filter-bar__clear')!.hasAttribute('inert')).toBe(true);
    await update(bar({ key: 'chosen', defaultValue: { class: ['3A'], week: ['last'] } } as never));
    expect(container.querySelector('.ds-filter-bar')!.getBoundingClientRect().height).toBe(height);
    await getByRole('button', { name: 'Clear all' }).click();
    await expect.element(getByRole('button', { name: 'Class', exact: true })).toHaveFocus();
    await expect.element(getByText('All filters are clear.')).toBeInTheDocument();
  });

  it('dar kapta tek butona iner, bütün süzgeçler aynı paneldedir', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(bar({ onChange, defaultValue: { week: ['last'] }, result: '4 reports' }), adult);
    await getByRole('button', { name: 'Filters: 1' }).click();
    await expect.element(getByRole('listbox', { name: 'Class' })).toBeVisible();
    await getByRole('option', { name: 'Class 3B' }).click();
    expect(onChange).toHaveBeenLastCalledWith({ week: ['last'], class: ['3B'] });
    await getByRole('button', { name: 'Clear all' }).click();
    expect(onChange).toHaveBeenLastCalledWith({});
    await getByRole('button', { name: 'Done' }).click();
    await expect.element(getByRole('button', { name: 'Filters', exact: true })).toBeVisible();
  });

  it('geniş kapta da iki satırı aşan süzgeçler tek butona iner', async () => {
    await page.viewport(700, 800);
    const many = Array.from({ length: 14 }, (_, index) => ({ id: String(index), label: `A longer name ${index}`, options: filters[1]!.options }));
    const { getByRole, update } = await render(bar({ filters: many }), adult);
    await expect.element(getByRole('button', { name: 'Filters', exact: true })).toBeVisible();
    await update(bar());
    await expect.element(getByRole('button', { name: 'Week', exact: true })).toBeVisible();
  });

  it('liste butonundan geniş açılır, kelime bölünmez', async () => {
    await page.viewport(1024, 800);
    const skills = { id: 'skill', label: 'Skill', multiple: true, options: ['Listening', 'Speaking'].map((name) => ({ value: name, label: name, icon: FilterIcon })) };
    const { getByRole } = await render(bar({ filters: [skills] }), adult);
    await getByRole('button', { name: 'Skill', exact: true }).click();
    // Açılırken büyüyen panelde de gerçek boy okunur.
    expect([...document.querySelectorAll<HTMLElement>('.ds-option')].map((row) => row.offsetHeight)).toEqual([48, 48]);
  });

  it('sonuç alt satıra inince satırın başından başlar', async () => {
    await page.viewport(1024, 800);
    const names = ['A longer class name', 'Another long filter name'].map((label) => ({ id: label, label, options: filters[1]!.options }));
    const { container } = await render(<div style={{ inlineSize: 640 }}>{bar({ filters: names, result: '1,204 reports from three schools' })}</div>, adult);
    const start = (selector: string) => container.querySelector(selector)!.getBoundingClientRect();
    expect(start('.ds-filter-bar__result').top).toBeGreaterThan(start('.ds-filter-bar__box').bottom);
    expect(start('.ds-filter-bar__result').left).toBe(start('.ds-filter-bar').left);
  });

  it('kalan sonucu yalnızca seçimden sonra söyler', async () => {
    await page.viewport(1024, 800);
    const { getByRole, container, update } = await render(bar({ result: '12 reports' }), adult);
    const said = () => container.querySelector('[data-live-announcer]')!.textContent;
    await update(bar({ result: '11 reports' }));
    expect(said()).toBe('');
    await getByRole('button', { name: 'Week', exact: true }).click();
    await getByRole('option', { name: 'Last week' }).click();
    await update(bar({ result: '4 reports' }));
    await expect.poll(said).toContain('4 reports');
  });

  it('erişilebilirlik kurallarına uyar', async () => {
    await page.viewport(1024, 800);
    const { container } = await render(bar({ defaultValue: { class: ['3A'] }, result: '4 reports' }), adult);
    await expectNoAxeProblems(container);
  });
});
