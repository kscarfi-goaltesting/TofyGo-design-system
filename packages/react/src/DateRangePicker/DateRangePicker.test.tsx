import { page, userEvent } from 'vitest/browser';
import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { datePickerSizes, resetWarnings, type DateRangePickerProps as CoreProps } from '@ds/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, layerSettled, render, touchSize } from '../../test/render.tsx';
import { AppProvider } from '../AppProvider/AppProvider.tsx';
import { DateRangePicker, type DateRangePickerProps } from './DateRangePicker.tsx';

const adult = { audience: 'adult' } as const;
const december = { start: '2026-12-01', end: '2026-12-23' };
const presets = [
  { label: 'Last week', value: { start: '2026-12-14', end: '2026-12-20' } },
  { label: 'First term', value: { start: '2026-09-14', end: '2027-01-15' } },
];
const picker = (props: Partial<DateRangePickerProps> = {}) => <DateRangePicker label="Report days" defaultValue={december} {...props} />;
const opener = () => page.getByRole('button', { name: 'Open the calendar: Report days' });
const end = (name: 'First day' | 'Last day') => page.getByRole('textbox', { name: `Report days ${name}` });
const day = (name: string) => page.getByRole('button', { name: new RegExp(`${name}, 202`) });
const panel = () => page.getByRole('dialog', { name: 'Report days' });
const words = () => document.querySelector('.ds-panel-foot__words')!.textContent;
const cell = (iso: string) => document.querySelector<HTMLElement>(`[data-day="${iso}"]:not([data-outside-month])`)!;
const band = (iso: string) => cell(iso).querySelector<HTMLElement>('.ds-date-range-picker__band');

describe('DateRangePicker', () => {
  beforeEach(() => page.viewport(1024, 900));
  afterEach(() => page.viewport(414, 896));

  it('iki basış bir aralıktır: ilki yarım kalır ve söylenir, ikincisinden sonra gün sayısı yazar ve panel açık kalır', async () => {
    const onChange = vi.fn();
    const { play } = await render(picker({ onChange }), adult);
    await userEvent.click(opener());
    expect(words()).toBe('23 days');
    await userEvent.click(day('December 10'));
    await expect.poll(words).toBe('Now pick the last day.');
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.click(day('December 14'));
    expect(onChange.mock.calls).toEqual([[{ start: '2026-12-10', end: '2026-12-14' }]]);
    await expect.poll(words).toBe('5 days');
    await expect.element(panel()).toBeVisible();
    await expect.element(end('First day')).toHaveValue('12/10/2026');
    await expect.element(end('Last day')).toHaveValue('12/14/2026');
    expect(play.mock.calls.filter(([name]) => name === 'select')).toHaveLength(1);
  });

  it('ikinci gün daha erkense uçlar yer değiştirir', async () => {
    const onChange = vi.fn();
    await render(picker({ onChange, defaultValue: undefined, min: '2026-12-01', max: '2026-12-31' }), adult);
    await userEvent.click(opener());
    expect(words()).toBe('Pick the first day.');
    await userEvent.click(day('December 14'));
    await userEvent.click(day('December 10'));
    expect(onChange.mock.calls).toEqual([[{ start: '2026-12-10', end: '2026-12-14' }]]);
  });

  it('yarım seçim paneli kapatınca bırakılır, eski aralık kalır', async () => {
    const onChange = vi.fn();
    await render(picker({ onChange }), adult);
    await userEvent.click(opener());
    await userEvent.click(day('December 10'));
    await expect.poll(words).toBe('Now pick the last day.');
    await userEvent.keyboard('{Escape}');
    await expect.element(panel()).not.toBeInTheDocument();
    await expect.element(opener()).toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
    await expect.element(end('Last day')).toHaveValue('12/23/2026');
    await userEvent.click(opener());
    await expect.poll(words).toBe('23 days');
  });

  it('klavyeyle seçilir: panel ilk günde açılır, oklar gezer ve bant odağa kadar uzar', async () => {
    const onChange = vi.fn();
    await render(picker({ onChange }), adult);
    (opener().element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}');
    await expect.poll(() => (document.activeElement as HTMLElement).dataset.day).toBe('2026-12-01');
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{Enter}{ArrowDown}');
    // İlk gün seçilince odak bir gün ilerler: aşağı ok 4'ünden 11'ine iner. Seçilen uç dolu, ön izleme yalnızca banttır.
    await expect.poll(() => band('2026-12-11')).not.toBeNull();
    expect(cell('2026-12-03').dataset.end).toBe('true');
    expect(cell('2026-12-11').dataset.end).toBeUndefined();
    expect(band('2026-12-12')).toBeNull();
    await userEvent.keyboard('{Enter}');
    expect(onChange.mock.calls).toEqual([[{ start: '2026-12-03', end: '2026-12-11' }]]);
  });

  it('hazır aralık seçilince panel kapanır; seçili olan işaretlidir, sınırın dışındaki kapalıdır', async () => {
    const onChange = vi.fn();
    await render(picker({ onChange, presets, min: '2026-12-01' }), adult);
    await userEvent.click(opener());
    await expect.element(page.getByRole('group', { name: 'Quick picks' })).toBeVisible();
    await expect.element(page.getByRole('button', { name: 'First term' })).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(page.getByRole('button', { name: 'Last week' }));
    expect(onChange.mock.calls).toEqual([[{ start: '2026-12-14', end: '2026-12-20' }]]);
    await expect.element(panel()).not.toBeInTheDocument();
    await userEvent.click(opener());
    await expect.element(page.getByRole('button', { name: 'Last week' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('elle yazılır: uçlar arasında geçerken susar, alandan çıkınca okur', async () => {
    const onChange = vi.fn();
    await render(picker({ onChange, defaultValue: undefined }), adult);
    await userEvent.fill(end('First day'), '12012026');
    await userEvent.tab();
    await expect.element(end('Last day')).toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.fill(end('Last day'), '1/4/2027');
    await userEvent.keyboard('{Enter}');
    expect(onChange.mock.calls).toEqual([[{ start: '2026-12-01', end: '2027-01-04' }]]);
    await expect.element(end('Last day')).toHaveValue('01/04/2027');
    await userEvent.fill(end('First day'), '');
    await userEvent.fill(end('Last day'), '');
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('yarım, okunamayan, ters ve sınır dışı yazı silinmez; ne yapılacağı söylenir', async () => {
    const onChange = vi.fn();
    const { container } = await render(picker({ onChange, min: '2026-09-14', max: '2027-06-18' }), adult);
    const type = async (first: string, last: string) => {
      await userEvent.fill(end('First day'), first);
      await userEvent.fill(end('Last day'), last);
      await userEvent.keyboard('{Enter}');
    };
    const says = (text: string) => expect.element(end('Last day')).toHaveAccessibleDescription(text);
    await type('12/01/2026', '');
    await says('Pick both days.');
    expect(onChange).toHaveBeenLastCalledWith(null);
    await expect.element(end('First day')).toHaveAttribute('aria-invalid', 'true');
    await type('12/01/2026', 'soon');
    await says('Enter the date as MM/DD/YYYY.');
    await type('12/23/2026', '12/01/2026');
    await says('The last day comes before the first. Change one of them.');
    await expect.element(end('First day')).toHaveValue('12/23/2026');
    await type('01/01/2020', '12/01/2026');
    await says('Choose September 14, 2026 or later.');
    await type('12/01/2026', '12/01/2030');
    await says('Choose June 18, 2027 or earlier.');
    await expectNoAxeProblems(container);
  });

  it('sınırın dışındaki gün kapalıdır, oklar sınırda durur', async () => {
    const onChange = vi.fn();
    await render(picker({ onChange, min: '2026-12-05', max: '2026-12-31', defaultValue: { start: '2026-12-07', end: '2026-12-08' } }), adult);
    await userEvent.click(opener());
    expect(cell('2026-12-04').getAttribute('aria-disabled')).toBe('true');
    await expect.element(page.getByRole('button', { name: 'Previous month' })).toHaveAttribute('aria-disabled', 'true');
    await expect.element(page.getByRole('button', { name: 'Next month' })).toHaveAttribute('aria-disabled', 'true');
  });

  it('seçilemeyen gün seçilmez ve nedeni yazar; aralığın içinde soluk kalır, üstü çizilmez', async () => {
    const onChange = vi.fn();
    await render(picker({ onChange, isUnavailable: (each) => ['2026-12-05', '2026-12-26'].includes(each) }), adult);
    await userEvent.click(opener());
    expect(getComputedStyle(cell('2026-12-05')).textDecorationLine).toBe('none');
    expect(getComputedStyle(cell('2026-12-26')).textDecorationLine).toBe('line-through');
    expect(band('2026-12-05')).not.toBeNull();
    await userEvent.click(cell('2026-12-05'), { force: true });
    await expect.poll(words).toBe('This day is not available.');
    await userEvent.click(day('December 4'));
    await userEvent.click(day('December 7'));
    expect(onChange.mock.calls).toEqual([[{ start: '2026-12-04', end: '2026-12-07' }]]);
  });

  it('şerit hafta içinde kesintisizdir, uç günün altına girer; haftanın kenarında yuvarlanır', async () => {
    await render(picker({ defaultValue: { start: '2026-12-03', end: '2026-12-08' } }), adult);
    await userEvent.click(opener());
    await layerSettled();
    const [thursday, friday, sunday, monday] = ['2026-12-03', '2026-12-04', '2026-12-06', '2026-12-07'].map((iso) => band(iso)!.getBoundingClientRect()) as [DOMRect, DOMRect, DOMRect, DOMRect];
    const start = cell('2026-12-03').getBoundingClientRect();
    expect(thursday.left).toBeCloseTo(start.left + start.width / 2, 0);
    expect(thursday.right).toBeCloseTo(friday.left, 0);
    expect(sunday.right).toBeCloseTo(cell('2026-12-06').getBoundingClientRect().right - 2, 0);
    expect(monday.left).toBeCloseTo(cell('2026-12-07').getBoundingClientRect().left + 2, 0);
    // Köşenin kendisi markanındır: köşesiz markada o da 0'dır.
    expect(band('2026-12-06')!.dataset.to).toBe('round');
    expect(band('2026-12-07')!.dataset.from).toBe('round');
    expect(getComputedStyle(band('2026-12-04')!).borderStartEndRadius).toBe('0px');
  });

  it('geniş pencerede iki ay yan yanadır ve birer ay ilerler; Türkçede hafta pazartesi başlar', async () => {
    await render(picker(), { ...adult, locale: 'tr' });
    await userEvent.click(page.getByRole('button', { name: 'Takvimi aç: Report days' }));
    const titles = () => [...document.querySelectorAll('.ds-calendar__title')].map((each) => each.textContent);
    expect(titles()).toEqual(['Aralık 2026', 'Ocak 2027']);
    expect(document.querySelector('.ds-calendar__weekday')!.textContent).toBe('Pzt');
    await userEvent.click(page.getByRole('button', { name: 'Sonraki ay' }));
    await expect.poll(titles).toEqual(['Ocak 2027', 'Şubat 2027']);
    expect(document.querySelector('.ds-date-range-picker__ends')!.textContent).toBe('ilearası');
  });

  it('dar pencerede alttan tek ay açılır, "Tamam" kapatır; silmek paneli kapatmaz', async () => {
    await page.viewport(390, 800);
    const onChange = vi.fn();
    const { container } = await render(picker({ onChange, presets: ['One', 'Two', 'Three', 'Four'].map((each) => ({ label: `Quick pick ${each}`, value: december })) }), adult);
    await userEvent.click(opener());
    expect(document.querySelectorAll('.ds-calendar__grid')).toHaveLength(1);
    // Hazır aralıkların hepsi kaydırmadan görünür: sığmayan alt satıra iner.
    const quick = page.getByRole('group', { name: 'Quick picks' }).element();
    expect(new Set([...quick.children].map((chip) => chip.getBoundingClientRect().top)).size).toBeGreaterThan(1);
    expect(Math.max(...[...quick.children].map((chip) => chip.getBoundingClientRect().right))).toBeLessThanOrEqual(quick.getBoundingClientRect().right + 1);
    expect(touchSize(cell('2026-12-10')).width).toBeGreaterThanOrEqual(48);
    await userEvent.click(page.getByRole('button', { name: 'Clear the dates' }));
    expect(onChange.mock.calls).toEqual([[null]]);
    await expect.poll(words).toBe('Pick the first day.');
    await expectNoAxeProblems(document.querySelector('.ds-overlay')!);
    await userEvent.click(page.getByRole('button', { name: 'Done' }));
    await expect.element(panel()).not.toBeInTheDocument();
    expect(container.querySelector<HTMLInputElement>('.ds-field__control')!.value).toBe('');
  });

  it('yedi gün sığmayan pencerede günler alta dizilir, yana taşmaz ve 48 pikseli korur', async () => {
    await page.viewport(320, 640);
    await render(picker(), adult);
    await userEvent.click(opener());
    await expect.poll(() => cell('2026-12-10').querySelector<HTMLElement>('.ds-calendar__name')?.dataset.word).toBe('Thu');
    await layerSettled();
    const boxes = ['2026-12-01', '2026-12-02'].map((iso) => cell(iso).getBoundingClientRect());
    expect(boxes[0]!.width).toBeGreaterThanOrEqual(48);
    expect(boxes[1]!.left - boxes[0]!.right).toBeGreaterThanOrEqual(8);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
  });

  it('formda iki uç tek değerdir, sıfırlanınca ilk aralık döner; yarım yazı formu durdurur', async () => {
    const { container } = await render(
      <form>
        {picker({ name: 'days' })}
        <button type="reset">Reset</button>
      </form>,
      adult,
    );
    const form = container.querySelector('form')!;
    expect(new FormData(form).get('days')).toBe('2026-12-01/2026-12-23');
    await userEvent.fill(end('Last day'), '');
    await userEvent.keyboard('{Tab}');
    await expect.poll(() => form.checkValidity()).toBe(false);
    expect(new FormData(form).get('days')).toBe('');
    await userEvent.click(page.getByRole('button', { name: 'Reset' }));
    await expect.element(end('Last day')).toHaveValue('12/23/2026');
    expect(form.checkValidity()).toBe(true);
  });

  it('dışarıdan yönetilir: uygulama kabul etmezse alan eski aralığı gösterir', async () => {
    const onChange = vi.fn();
    const { update } = await render(picker({ defaultValue: undefined, value: december, onChange }), adult);
    await userEvent.fill(end('Last day'), '12/24/2026');
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenLastCalledWith({ start: '2026-12-01', end: '2026-12-24' });
    await expect.element(end('Last day')).toHaveValue('12/23/2026');
    await update(picker({ defaultValue: undefined, value: null }));
    await expect.element(end('First day')).toHaveValue('');
  });

  it('kapalıyken ve salt okunurken takvim açılmaz', async () => {
    const { update } = await render(picker({ readOnly: true }), adult);
    await userEvent.click(opener(), { force: true });
    await expect.element(panel()).not.toBeInTheDocument();
    await update(picker({ disabled: true }));
    await expect.element(end('First day')).toBeDisabled();
  });

  it('dar kutuda iki uç boşken de doluyken de tek satırdadır, kutu öbür alanlardan yüksek durmaz', async () => {
    const { container, update } = await render(<div />, adult);
    const pen = document.createElement('canvas').getContext('2d')!;
    /** İki tarih ve aradaki söz bu kutuya sığar mı? Eni markanın fontu belirler; sığmazsa ikincisi alta iner, sıradaki test ona bakar. */
    const fits = () => {
      const ends = container.querySelector('.ds-date-range-picker__ends')!;
      const dates = [...ends.querySelectorAll('input')];
      pen.font = getComputedStyle(dates[0]!).font;
      const words = [...dates.map((date) => date.value), ends.querySelector('span')!.textContent, '  '];
      return words.reduce((sum, word) => sum + pen.measureText(word).width, 0) < ends.clientWidth - 6;
    };
    let single = 0;
    for (const locale of ['en', 'tr'] as const)
      for (const width of [272, 294, 342]) {
        await update(
          <AppProvider audience="adult" locale={locale}>
            <div key={locale + width} style={{ inlineSize: width }}>
              {picker()}
              {picker({ defaultValue: null })}
            </div>
          </AppProvider>,
        );
        await document.fonts.ready;
        if (!fits()) continue;
        single++;
        expect([...container.querySelectorAll('.ds-field__box')].map((box) => box.getBoundingClientRect().height), `${locale} ${width}`).toEqual([48, 48]);
        const [first, last] = [...container.querySelectorAll('.ds-date-range-picker__end')].map((each) => each.getBoundingClientRect()) as [DOMRect, DOMRect];
        expect(last.top).toBe(first.top);
      }
    expect(single, '390 piksellik telefonda iki dilde de tek satır').toBeGreaterThanOrEqual(2);
  });

  it.each([100, 200])('en geniş tarih de biçim örneği de kesilmez, alan boşken ve doluyken aynı boydadır (yazı %i)', async (text) => {
    const pen = document.createElement('canvas').getContext('2d')!;
    const widest = { start: '2030-04-04', end: '2030-04-14' };
    document.documentElement.style.fontSize = `${text}%`;
    try {
      const { container, update } = await render(<div />, adult);
      // 320 pikselden 430 piksele telefonlarda kartın içindeki alan.
      for (const width of [222, 246, 262, 277, 292, 332]) {
        await update(
          <div key={width} style={{ inlineSize: width }}>
            {picker({ defaultValue: null })}
            {picker({ defaultValue: widest })}
          </div>,
        );
        await document.fonts.ready;
        const heights = [...container.querySelectorAll('.ds-field__box')].map((box) => Math.round(box.getBoundingClientRect().height));
        expect(Math.abs(heights[0]! - heights[1]!), `${width} px: ${heights}`).toBeLessThanOrEqual(6);
        for (const input of container.querySelectorAll('input')) {
          const isEmpty = input.value === '';
          pen.font = getComputedStyle(input, isEmpty ? '::placeholder' : undefined).font;
          expect(pen.measureText(isEmpty ? input.placeholder : input.value).width, `${width} px, ${input.value || input.placeholder}, ${pen.font}`).toBeLessThanOrEqual(input.clientWidth + 0.5);
        }
      }
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('yedi gün 360 piksellik telefonun kartına yan yana sığar', async () => {
    await page.viewport(360, 800);
    await render(picker(), adult);
    await userEvent.click(page.getByRole('button', { name: /calendar/i }));
    const first = () => [...document.querySelectorAll('[role="gridcell"], .ds-calendar__day')].slice(0, 7).map((day) => Math.round(day.getBoundingClientRect().top));
    await expect.poll(() => new Set(first()).size).toBe(1);
  });

  it('boylar alan yüksekliğindedir, çok dar kapta ikinci uç alta iner ve yana taşmaz', async () => {
    const { container, update } = await render(
      <>
        {datePickerSizes.map((size) => (
          <DateRangePicker key={size} label={size} size={size} defaultValue={december} />
        ))}
      </>,
      adult,
    );
    expect([...container.querySelectorAll('.ds-field__box')].map((box) => box.getBoundingClientRect().height)).toEqual([32, 40, 48, 56]);
    await update(<div style={{ inlineSize: 220 }}>{picker()}</div>);
    const box = container.querySelector('.ds-field__box')!;
    expect(box.getBoundingClientRect().height).toBe(96);
    const ends = box.querySelector('.ds-date-range-picker__ends')!;
    expect(ends.scrollWidth).toBeLessThanOrEqual(ends.clientWidth);
    expect(ends.getBoundingClientRect().right).toBeLessThanOrEqual(box.querySelector('.ds-field-action')!.getBoundingClientRect().left);
  });

  it('içeriğine göre daralan bir düzende sıkışmaz, dar kapta yana taşmaz', async () => {
    const at = async (width: number) => {
      const { container, unmount } = await render(<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width }}>{picker()}</div>, adult);
      const box = container.querySelector('.ds-date-range-picker__box')!.getBoundingClientRect().width;
      await unmount();
      return Math.round(box);
    };
    expect(await at(640)).toBe(400);
    expect(await at(280)).toBe(280);
  });

  it('sunucuda çizilir, `ref` ilk uca, `id` ve `testID` girişe iner; çocuk ekranında uyarır', async () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = await render(picker({ ref, id: 'days', testID: 'picker' }), adult);
    expect(ref.current).toBe(end('First day').element());
    expect(ref.current!.id).toBe('days');
    expect(ref.current!.dataset.testid).toBe('picker');
    await expectNoAxeProblems(container);
    const html = (audience: 'adult' | 'child', props: Partial<CoreProps> = {}) => renderToString(<AppProvider audience={audience}>{picker(props)}</AppProvider>);
    expect(html('adult')).toContain('12/01/2026');
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    html('child');
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('DateRangePicker yetişkin içindir'));
    warn.mockRestore();
  });

  it('alçak ekranda panel başlangıç gününü göstererek açılır', async () => {
    await page.viewport(844, 300);
    await render(picker({ defaultValue: { start: '2026-12-28', end: '2026-12-30' } }), adult);
    await userEvent.click(opener());
    const isSeen = () => {
      const { top, bottom } = cell('2026-12-28').getBoundingClientRect();
      const body = document.querySelector('.ds-overlay__body')!.getBoundingClientRect();
      return top >= body.top - 1 && bottom <= body.bottom + 1;
    };
    await expect.poll(isSeen).toBe(true);
  });
});
