import { page, userEvent } from 'vitest/browser';
import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { controlSizes, resetWarnings } from '@ds/core';
import { ClockIcon } from '@ds/icons';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { AppProvider } from '../AppProvider/AppProvider.tsx';
import { MultiSelect, type MultiSelectProps } from './MultiSelect.tsx';

const options = ['Reading', 'Listening', 'Speaking', 'Writing'].map((label) => ({ value: label.toLowerCase(), label }));
const many = ['Ankara', 'Iğdır', 'Isparta', 'İstanbul', 'Işık', 'Sivas', 'Bursa', 'Van', 'Muş', 'Ordu', 'Rize', 'Tokat', 'Uşak'].map((label) => ({ value: label, label }));
const pick = (props: Partial<MultiSelectProps> = {}) => <MultiSelect label="Skills" options={options} {...props} />;
const field = () => page.getByRole('button', { name: /^Skills/ });
const list = () => page.getByRole('listbox', { name: 'Skills' });
const row = (name: string) => page.getByRole('option', { name });
const settled = () => expect.poll(() => document.querySelector('.ds-overlay')?.getAnimations({ subtree: true }).length ?? 0).toBe(0);

describe('MultiSelect', () => {
  beforeEach(() => page.viewport(1024, 768));
  afterEach(() => page.viewport(414, 896));

  it('seçim listeyi kapatmaz, sıra seçeneklerindir, alanda ilki ve kalanın sayısı yazar', async () => {
    const onChange = vi.fn();
    const { play } = await render(pick({ onChange }));
    await expect.element(field()).toHaveAccessibleName('Skills Pick one or more');
    await userEvent.click(field());
    await expect.element(list()).toHaveAttribute('aria-multiselectable', 'true');
    await userEvent.click(row('Writing'));
    await userEvent.click(row('Reading'));
    await userEvent.click(row('Speaking'));
    expect(onChange.mock.calls).toEqual([[['writing']], [['reading', 'writing']], [['reading', 'speaking', 'writing']]]);
    expect(play.mock.calls).toEqual([['tap'], ['select'], ['select'], ['select']]);
    await expect.element(list()).toBeVisible();
    await expect.element(page.getByText('3 picked')).toBeVisible();
    await userEvent.click(row('Reading'));
    expect(onChange).toHaveBeenLastCalledWith(['speaking', 'writing']);
    await userEvent.keyboard('{Escape}');
    await expect.element(list()).not.toBeInTheDocument();
    await expect.element(field()).toHaveAccessibleName('Skills Speaking, 1 more');
    expect(document.querySelector('.ds-pick-field__count')!.textContent).toBe('+1');
    await expect.element(field()).toHaveFocus();
  });

  it('klavye: ok açar ve gezer, Boşluk seçer, Home ve End uçlara gider, Esc seçimi silmeden kapatır', async () => {
    const onChange = vi.fn();
    await render(pick({ onChange }));
    await userEvent.keyboard('{Tab}{ArrowDown}');
    await expect.element(row('Reading')).toHaveFocus();
    await userEvent.keyboard(' {End} {Home}{ArrowDown}');
    await expect.element(row('Listening')).toHaveFocus();
    expect(onChange).toHaveBeenLastCalledWith(['reading', 'writing']);
    await userEvent.keyboard('{Escape}');
    await expect.element(list()).not.toBeInTheDocument();
    expect(onChange).toHaveBeenCalledTimes(2);
    await expect.element(field()).toHaveFocus();
    // Seçim varken ilk seçilenden, ok yukarıyla da listeden devam edilir.
    await userEvent.keyboard('{ArrowUp}');
    await expect.element(row('Reading')).toHaveFocus();
  });

  it('fareyle açılınca hiçbir satır işaretli durmaz, yazılan harf satıra götürür', async () => {
    await render(pick());
    await userEvent.click(field());
    await expect.element(list()).toHaveFocus();
    expect(document.querySelector('[data-focus-visible]')).toBeNull();
    await userEvent.keyboard('w');
    await expect.element(row('Writing')).toHaveFocus();
  });

  it('sınır dolunca kalanlar kapanır ve nedeni söylenir; seçilen yine bırakılır', async () => {
    const onChange = vi.fn();
    await render(pick({ max: 2, defaultValue: ['reading'], onChange }));
    await userEvent.click(field());
    await expect.element(list()).toHaveAccessibleDescription('1 picked You can pick up to 2.');
    const said = () => [...document.querySelectorAll('.ds-overlay [role="status"]')].map((region) => region.textContent).join('');
    expect(said()).toBe('');
    await userEvent.click(row('Speaking'));
    await expect.element(row('Listening')).toHaveAttribute('aria-disabled', 'true');
    expect(said()).toBe('You can pick up to 2.');
    await userEvent.keyboard('{Control>}a{/Control}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(['reading', 'speaking']);
    await userEvent.click(row('Reading'));
    expect(onChange).toHaveBeenLastCalledWith(['speaking']);
    await expect.element(row('Listening')).not.toHaveAttribute('aria-disabled');
    expect(said()).toBe('');
  });

  it('Ctrl+A ve Shift sınırı aşmaz, kapalı seçeneğe dokunmaz', async () => {
    const onChange = vi.fn();
    await render(pick({ max: 2, options: options.map((option) => ({ ...option, disabled: option.value === 'reading' })), onChange }));
    await userEvent.keyboard('{Tab}{Enter}{Control>}a{/Control}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(['listening', 'speaking']);
  });

  it('temizleyince seçim boşalır ve odak listede kalır; kapalı seçenek seçili kalır', async () => {
    const onChange = vi.fn();
    const locked = options.map((option) => ({ ...option, disabled: option.value === 'reading' }));
    const { update } = await render(pick({ defaultValue: ['reading', 'writing'], onChange }));
    await userEvent.click(field());
    await userEvent.click(page.getByRole('button', { name: 'Clear' }));
    expect(onChange).toHaveBeenCalledExactlyOnceWith([]);
    await expect.element(page.getByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
    expect(list().element().contains(document.activeElement)).toBe(true);
    await update(<MultiSelect key="other" label="Skills" options={locked} defaultValue={['reading', 'writing']} onChange={onChange} />);
    await userEvent.click(field());
    await userEvent.click(page.getByRole('button', { name: 'Clear' }));
    expect(onChange).toHaveBeenLastCalledWith(['reading']);
  });

  it('on ikiden çok seçenekte arama gelir: yazınca süzer, Enter seçer, Esc önce yazıyı siler', async () => {
    const onChange = vi.fn();
    await render(pick({ options: many, onChange }));
    await userEvent.click(field());
    const search = page.getByRole('combobox', { name: 'Search the list' });
    await expect.element(search).toHaveFocus();
    await userEvent.keyboard('isi');
    await expect.poll(() => page.getByRole('option').all().length).toBe(1);
    await expect.element(search).toHaveAttribute('aria-activedescendant', row('Işık').element().id);
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(['Işık']);
    await expect.element(search).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect.element(search).toHaveValue('');
    await expect.poll(() => page.getByRole('option').all().length).toBe(many.length);
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(search).toHaveAttribute('aria-activedescendant');
    await userEvent.keyboard('qqq');
    await expect.element(page.getByText('No match. Try fewer letters.').first()).toBeVisible();
    await userEvent.keyboard('{Escape}{Escape}');
    await expect.element(list()).not.toBeInTheDocument();
    await expect.element(field()).toHaveFocus();
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('aramanın sildiği yazı bir sonraki açılışa kalmaz, süzülen listede eski seçim durur', async () => {
    const onChange = vi.fn();
    await render(pick({ options: many, searchable: true, defaultValue: ['Van'], onChange }));
    await userEvent.click(field());
    await userEvent.keyboard('ank{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(['Ankara', 'Van']);
    await userEvent.keyboard('{Escape}{Escape}');
    await expect.element(list()).not.toBeInTheDocument();
    await userEvent.click(field());
    await expect.element(page.getByRole('combobox')).toHaveValue('');
  });

  it('listede olmayan seçim atılmaz ve başta gelir', async () => {
    const onChange = vi.fn();
    await render(pick({ value: ['drawing', 'writing'], onChange }));
    await expect.element(field()).toHaveAccessibleName('Skills Writing');
    await userEvent.click(field());
    await userEvent.click(row('Reading'));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(['drawing', 'reading', 'writing']);
    // Dışarıdan yönetilen değer onaylanmadan değişmez.
    await expect.element(row('Reading')).toHaveAttribute('aria-selected', 'false');
  });

  it('dar pencerede liste alttan gelir, "Done" ile kapanır; aramaya kendiliğinden odaklanmaz', async () => {
    await page.viewport(390, 760);
    await render(pick({ searchable: true, defaultValue: ['reading'] }));
    await userEvent.click(field());
    await expect.element(page.getByRole('heading', { name: 'Skills' })).toBeVisible();
    await expect.element(page.getByRole('combobox')).not.toHaveFocus();
    await userEvent.click(page.getByRole('button', { name: 'Clear' }));
    await expect.element(page.getByRole('button', { name: 'Done' })).toHaveFocus();
    await userEvent.click(page.getByRole('button', { name: 'Done' }));
    await expect.element(list()).not.toBeInTheDocument();
    await expect.element(field()).toHaveFocus();
  });

  it('uzun listede yalnızca satırlar kayar: arama ve sayı görünür kalır', async () => {
    await page.viewport(1024, 480);
    await render(pick({ options: many }));
    await userEvent.click(field());
    await settled();
    const panel = document.querySelector('.ds-overlay__panel')!.getBoundingClientRect();
    expect(panel.bottom).toBeLessThanOrEqual(480);
    const foot = document.querySelector('.ds-panel-foot')!.getBoundingClientRect();
    const search = document.querySelector('.ds-overlay .ds-field__box')!.getBoundingClientRect();
    expect(foot.bottom).toBeLessThanOrEqual(panel.bottom);
    expect(search.top).toBeGreaterThanOrEqual(panel.top);
    const body = document.querySelector('.ds-overlay__body')!;
    expect(body.scrollHeight).toBeLessThanOrEqual(body.clientHeight + 1);
    const rows = list().element();
    expect(rows.scrollHeight).toBeGreaterThan(rows.clientHeight);
  });

  it('beş boy da kontrol yüksekliğindedir; dört seçim de alanı uzatmaz, panel seçimle uzamaz', async () => {
    const all = options.map((option) => option.value);
    const { container } = await render(
      <div style={{ inlineSize: 200 }}>
        {controlSizes.map((size) => (
          <MultiSelect key={size} label={size} hideLabel size={size} options={options.map((option) => ({ ...option, icon: ClockIcon, label: `${option.label} every single day` }))} defaultValue={all} />
        ))}
      </div>,
      { audience: 'adult' },
    );
    const boxes = [...container.querySelectorAll('.ds-field__box')];
    expect(boxes.map((box) => box.getBoundingClientRect().height)).toEqual([32, 40, 48, 56, 64]);
    for (const count of container.querySelectorAll('.ds-pick-field__count')) {
      const box = count.closest('.ds-field__box')!.getBoundingClientRect();
      expect(count.getBoundingClientRect().right).toBeLessThan(box.right);
      expect(count.textContent).toBe('+3');
    }
  });

  it('panel ilk seçimde boyunu değiştirmez, dokunma alanları 48 pikseldir', async () => {
    await render(pick());
    await userEvent.click(field());
    await settled();
    const panel = document.querySelector('.ds-overlay__panel')!;
    const before = panel.getBoundingClientRect().height;
    await userEvent.click(row('Reading'));
    await expect.element(page.getByRole('button', { name: 'Clear' })).toBeVisible();
    expect(panel.getBoundingClientRect().height).toBe(before);
    for (const part of [...list().element().querySelectorAll('[role="option"]'), page.getByRole('button', { name: 'Clear' }).element()]) expect(touchSize(part).height).toBeGreaterThanOrEqual(48);
  });

  it('kapalıyken ve seçeneği yokken açılmaz; salt okunurken seçimlerin hepsi yazıdır', async () => {
    const { update } = await render(pick({ disabled: true, defaultValue: ['reading', 'writing'] }));
    await expect.element(field()).toHaveAttribute('aria-disabled', 'true');
    await userEvent.keyboard('{Tab}{Enter}{ArrowDown}');
    await expect.element(field()).toHaveFocus();
    expect(document.querySelector('.ds-overlay')).toBeNull();
    await update(pick({ options: [] }));
    await expect.element(field()).toHaveAttribute('aria-disabled', 'true');
    await update(pick({ readOnly: true, value: ['reading', 'writing'] }));
    await expect.element(page.getByRole('textbox', { name: 'Skills' })).toHaveValue('Reading, Writing');
  });

  it('salt okunur alan tek satırda kontrol yüksekliğindedir; sığmayan seçim kesilmez, alt satıra iner', async () => {
    const at = (value: string[]) => (
      <div style={{ inlineSize: 200 }}>
        {controlSizes.map((size) => (
          <MultiSelect key={size} label={size} hideLabel size={size} options={options} readOnly value={value} />
        ))}
      </div>
    );
    const { container, update } = await render(at(['reading']), { audience: 'adult' });
    const heights = () => [...container.querySelectorAll('.ds-field__box')].map((box) => box.getBoundingClientRect().height);
    expect(heights()).toEqual([32, 40, 48, 56, 64]);
    const before = heights();
    await update(at(options.map((option) => option.value)));
    heights().forEach((height, index) => expect(height).toBeGreaterThan(before[index]!));
    for (const text of container.querySelectorAll('textarea')) {
      expect(text.value).toBe('Reading, Listening, Speaking, Writing');
      expect(text.scrollHeight).toBeLessThanOrEqual(text.clientHeight);
      expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth);
    }
  });

  it('formda her seçim adıyla gönderilir, form sıfırlanınca ilk seçime döner', async () => {
    const { container } = await render(
      <form>
        {pick({ name: 'skill', defaultValue: ['reading'] })}
        <button type="reset">Reset</button>
      </form>,
    );
    const sent = () => new FormData(container.querySelector('form')!).getAll('skill');
    await userEvent.click(field());
    await userEvent.click(row('Writing'));
    await userEvent.keyboard('{Escape}');
    await expect.poll(sent).toEqual(['reading', 'writing']);
    await userEvent.click(page.getByRole('button', { name: 'Reset' }));
    await expect.poll(sent).toEqual(['reading']);
    await expect.element(field()).toHaveAccessibleName('Skills Reading');
  });

  it('zorunlu alan boşken form gönderilmez, odak görünen alana gelir', async () => {
    const onSubmit = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
    await render(
      <form onSubmit={onSubmit}>
        {pick({ required: true })}
        <button type="submit">Send</button>
      </form>,
    );
    await userEvent.click(page.getByRole('button', { name: 'Send' }));
    expect(onSubmit).not.toHaveBeenCalled();
    await expect.element(field()).toHaveFocus();
  });

  it('kapalı ve açıkken erişilebilirlik sorunu yok', async () => {
    const { container } = await render(pick({ options: many, max: 3, name: 'skill', description: 'All that you want to practise.', defaultValue: ['Van', 'Muş', 'Rize'] }));
    await expectNoAxeProblems(container);
    await userEvent.click(field());
    await expect.element(list()).toBeVisible();
    await expectNoAxeProblems(document.body);
  });

  it('ref, id ve testID butondadır, className en dıştadır; sunucuda da çizilir', async () => {
    resetWarnings();
    const ref = createRef<HTMLButtonElement>();
    const { container } = await render(pick({ ref, id: 'skills', testID: 'skills-field', className: 'wide' }));
    expect(ref.current).toBe(document.getElementById('skills'));
    expect(ref.current).toHaveAttribute('data-testid', 'skills-field');
    expect(container.querySelector('.wide')!.contains(ref.current)).toBe(true);
    expect(renderToString(<AppProvider theme="light">{pick({ defaultValue: ['reading', 'speaking'] })}</AppProvider>)).toContain('Reading, 1 more');
  });
});
