import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { datePickerSizes } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Card } from '../Card/Card.tsx';
import { TimePicker } from '../TimePicker/TimePicker.tsx';
import { DatePicker } from './DatePicker.tsx';

const adult = { audience: 'adult' } as const;

describe('DatePicker', () => {
  beforeEach(() => page.viewport(1024, 900));
  afterEach(() => page.viewport(390, 800));

  it('yazılan tarihi alandan çıkınca ya da Enter ile okur', async () => {
    const onChange = vi.fn();
    const { getByLabelText } = await render(<DatePicker label="Report day" onChange={onChange} />, adult);
    const input = getByLabelText('Report day', { exact: true });
    await userEvent.fill(input, '12/23/2026');
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenLastCalledWith('2026-12-23');
    await userEvent.fill(input, '01042027');
    await userEvent.tab();
    expect(onChange).toHaveBeenLastCalledWith('2027-01-04');
    await expect.element(input).toHaveValue('01/04/2027');
  });

  it('okunamayan yazı silinmez, ne yazılacağı söylenir ve değer boşalır', async () => {
    const onChange = vi.fn();
    const { getByLabelText, container } = await render(<DatePicker label="Report day" defaultValue="2026-12-17" onChange={onChange} name="day" />, adult);
    const input = getByLabelText('Report day', { exact: true });
    await userEvent.fill(input, '14/35/2026');
    await userEvent.tab();
    await expect.element(input).toHaveValue('14/35/2026');
    await expect.element(input).toHaveAccessibleDescription('Enter the date as MM/DD/YYYY.');
    await expect.element(input).toHaveAttribute('aria-invalid', 'true');
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(container.querySelector<HTMLInputElement>('input[name="day"]')!.value).toBe('');
    await expectNoAxeProblems(container);
  });

  it('sınırın dışındaki tarih hangi günün olacağını söyler', async () => {
    const { getByLabelText } = await render(<DatePicker label="Report day" min="2026-12-24" max="2027-01-10" />, adult);
    const input = getByLabelText('Report day', { exact: true });
    await userEvent.fill(input, '12/01/2026');
    await userEvent.keyboard('{Enter}');
    await expect.element(input).toHaveAccessibleDescription('Choose December 24, 2026 or later.');
    await userEvent.fill(input, '02/01/2027');
    await userEvent.keyboard('{Enter}');
    await expect.element(input).toHaveAccessibleDescription('Choose January 10, 2027 or earlier.');
  });

  it('takvim seçili günde açılır, gün seçilince kapanır ve odak butona döner', async () => {
    const onChange = vi.fn();
    const { getByLabelText, getByRole } = await render(<DatePicker label="Report day" defaultValue="2026-12-17" onChange={onChange} />, adult);
    const button = getByRole('button', { name: 'Open the calendar: Report day' });
    (button.element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}');
    await expect.element(page.getByRole('button', { name: /December 17, 2026/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('2026-12-24');
    await expect.element(getByLabelText('Report day', { exact: true })).toHaveValue('12/24/2026');
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
    await expect.element(button).toHaveFocus();
  });

  it('dar pencerede alttan panel gelir, Escape kapatır, boş bırakılabilen alanda silinir', async () => {
    await page.viewport(360, 860);
    const onChange = vi.fn();
    const { getByRole } = await render(<DatePicker label="Report day" optional defaultValue="2026-12-17" onChange={onChange} />, adult);
    const button = getByRole('button', { name: 'Open the calendar: Report day' });
    await userEvent.click(button);
    const dialog = page.getByRole('dialog', { name: 'Report day' });
    await expect.element(dialog).toHaveAttribute('data-form', 'sheet');
    expect(dialog.element().querySelectorAll('th')).toHaveLength(7);
    await expect.poll(() => dialog.element().getAnimations({ subtree: true }).length).toBe(0);
    await expectNoAxeProblems(document.body);
    await userEvent.keyboard('{Escape}');
    await expect.element(dialog).not.toBeInTheDocument();
    await userEvent.click(button);
    // Panel hâlâ kayarken basılan yer, bırakılınca başka yerdedir.
    await expect.poll(() => dialog.element().getAnimations({ subtree: true }).length).toBe(0);
    await userEvent.click(page.getByRole('button', { name: 'Clear the date' }));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(null);
    await expect.element(dialog).not.toBeInTheDocument();
  });

  it('336 px altındaki pencerede de odak seçili güne geçer', async () => {
    await page.viewport(320, 860);
    const { getByRole } = await render(<DatePicker label="Report day" defaultValue="2026-12-17" />, adult);
    await userEvent.click(getByRole('button', { name: 'Open the calendar: Report day' }));
    await expect.element(page.getByRole('radio', { name: 'Year' })).toBeVisible();
    await expect.element(page.getByRole('button', { name: 'Thursday, December 17, 2026' })).toHaveFocus();
  });

  it('iki kat yazıda istenen yazım kesilmez, alan yazıyla birlikte uzar', async () => {
    document.documentElement.style.fontSize = '200%';
    try {
      for (const width of [1024, 390]) {
        await page.viewport(width, 900);
        const { getByLabelText, unmount } = await render(<DatePicker label="Report day" />, adult);
        const input = getByLabelText('Report day', { exact: true }).element() as HTMLInputElement;
        const { font, paddingLeft, paddingRight } = getComputedStyle(input);
        const ink = document.createElement('canvas').getContext('2d')!;
        ink.font = font;
        expect(ink.measureText(input.placeholder).width, `${width} px`).toBeLessThanOrEqual(input.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight));
        await unmount();
      }
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('dışarıdan yönetilir: uygulama değeri değiştirince yazılan yarım metin gider', async () => {
    const App = () => {
      const [day, setDay] = useState<string | null>('2026-12-17');
      return (
        <>
          <DatePicker label="Report day" value={day} onChange={setDay} />
          <button type="button" onClick={() => setDay('2027-03-02')}>
            March
          </button>
        </>
      );
    };
    const { getByLabelText, getByRole } = await render(<App />, adult);
    await userEvent.fill(getByLabelText('Report day', { exact: true }), 'soon');
    await userEvent.click(getByRole('button', { name: 'March' }));
    await expect.element(getByLabelText('Report day', { exact: true })).toHaveValue('03/02/2027');
  });

  it('kapalıyken ve salt okunurken takvim açılmaz', async () => {
    const { getByRole, update } = await render(<DatePicker label="Report day" disabled />, adult);
    const button = getByRole('button', { name: 'Open the calendar: Report day' });
    await expect.element(button).toHaveAttribute('aria-disabled', 'true');
    await update(<DatePicker label="Report day" readOnly />);
    await userEvent.click(button, { force: true });
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
  });

  it.each(datePickerSizes.map((size, index) => [size, [32, 40, 48, 56][index]!] as const))('%s boyu %i px’tir', async (size, height) => {
    const { container } = await render(<DatePicker label="Report day" size={size} />, adult);
    expect(container.querySelector('.ds-field__box')!.getBoundingClientRect().height).toBe(height);
  });

  it('okunamayan ve sınır dışı değer formu durdurur; tarayıcı alanın altındaki cümleyi söyler', async () => {
    const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
    const { getByLabelText, getByRole } = await render(
      <form ref={(form) => form?.addEventListener('submit', onSubmit)}>
        <DatePicker label="Report day" name="when" min="2026-01-01" />
        <Button submit>Save</Button>
      </form>,
      adult,
    );
    const input = getByLabelText('Report day', { exact: true });
    const control = input.element() as HTMLInputElement;
    for (const wrong of ['99/99/2026', '12/23/2020']) {
      await userEvent.fill(input, wrong);
      await userEvent.keyboard('{Enter}');
      await userEvent.click(getByRole('button', { name: 'Save' }));
      expect(onSubmit).not.toHaveBeenCalled();
      await expect.poll(() => document.querySelector('.ds-field__foot')!.textContent).toContain(control.validationMessage);
      expect(control.validationMessage).not.toBe('');
    }
    await userEvent.fill(input, '12/23/2026');
    // Cümle kalkarken altındaki buton yukarı kayar; ona, yerine oturunca basılır.
    await expect.poll(() => document.querySelector('.ds-field__said')).toBeNull();
    await expect.poll(() => document.getAnimations().length).toBe(0);
    await userEvent.click(getByRole('button', { name: 'Save' }));
    expect(control.validationMessage).toBe('');
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it('dar kapta öbür alanlarla aynı yerde biter, genişte tarih kadar yer tutar', async () => {
    const { container } = await render(
      [342, 640].map((inlineSize) => (
        <div key={inlineSize} style={{ inlineSize }}>
          <Card>
            <DatePicker label="First day" />
            <TimePicker label="First hour" />
          </Card>
        </div>
      )),
    );
    const { card, datePicker, timePicker } = getTokens();
    const narrow = 342 - 2 * card.padding.lg;
    const widths = [...container.querySelectorAll('.ds-field__box')].map((box) => Math.round(box.getBoundingClientRect().width));
    expect(widths).toEqual([narrow, narrow, datePicker.maxWidth, timePicker.maxWidth]);
  });

  it('alçak ekranda takvim seçili günü göstererek açılır', async () => {
    await page.viewport(844, 300);
    const { getByRole } = await render(<DatePicker label="First day" defaultValue="2026-12-28" />);
    await userEvent.click(getByRole('button', { name: 'Open the calendar: First day' }));
    const isSeen = () => {
      const day = document.activeElement!;
      const { top, bottom } = day.getBoundingClientRect();
      const body = document.querySelector('.ds-overlay__body')!.getBoundingClientRect();
      return day.matches('.ds-calendar__day') && day.textContent === '28' && top >= body.top - 1 && bottom <= body.bottom + 1;
    };
    await expect.poll(isSeen).toBe(true);
    // React Aria paneli yeniden ölçerken bir an ekran boyuna açar. Safari ve Firefox o an kaydırılan yeri unutur: gün de, kişinin kaydırdığı yer de kalır.
    const body = document.querySelector('.ds-overlay__body')!;
    await expect.poll(() => document.querySelector('.ds-overlay')!.getAnimations({ subtree: true }).length).toBe(0);
    for (const place of [body.scrollTop, 80]) {
      expect(place).toBeGreaterThan(75);
      body.scrollTop = place;
      window.dispatchEvent(new Event('resize'));
      await new Promise((done) => setTimeout(done, 100));
      expect(Math.abs(body.scrollTop - place)).toBeLessThan(2);
    }
  });
});
