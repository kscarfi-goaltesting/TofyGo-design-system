import { resetWarnings } from '@ds/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ErrorSummary } from './ErrorSummary.tsx';

const adult = { audience: 'adult' } as const;
const errors = [
  { name: 'name', label: 'Class name', message: 'Write a name.' },
  { name: 'level', message: 'Pick a level.' },
];

describe('ErrorSummary', () => {
  it('kaç şeyin düzeltileceğini söyler ve kutunun adı odur', async () => {
    const { getByRole, update } = await render(<ErrorSummary errors={errors} />, adult);
    await expect.element(getByRole('group', { name: '2 things to fix' })).toBeVisible();
    await update(<ErrorSummary errors={errors.slice(0, 1)} title="Look at this once more" />);
    await expect.element(getByRole('group', { name: 'Look at this once more' })).toBeVisible();
  });

  it('satır alanın adını ve cümlesini taşır, basınca alanın adını verir', async () => {
    const onSelect = vi.fn();
    const { getByRole, play } = await render(<ErrorSummary errors={errors} onSelect={onSelect} />, adult);
    await getByRole('button', { name: 'Class name Write a name.' }).click();
    await getByRole('button', { name: 'Pick a level.' }).click();
    expect(onSelect.mock.calls).toEqual([['name'], ['level']]);
    expect(play.mock.calls).toEqual([['tap'], ['tap']]);
  });

  it('götüreceği yer yoksa satır basılmaz, yalnızca okunur', async () => {
    const { container, getByText } = await render(<ErrorSummary errors={[...errors, { name: 'seats', message: 'The class is full.', hasField: false }]} onSelect={() => {}} />, adult);
    expect(container.querySelectorAll('button')).toHaveLength(2);
    await expect.element(getByText('The class is full.')).toBeVisible();
  });

  it('düzelen satır yerinde kalır ve tik alır; hepsi düzelince kutu aynı boydadır ve bunu söyler', async () => {
    const { container, getByRole, update } = await render(<ErrorSummary errors={errors} onSelect={() => {}} />, adult);
    const box = container.querySelector<HTMLElement>('.ds-error-summary')!;
    const height = box.offsetHeight;
    await update(<ErrorSummary errors={[{ ...errors[0]!, fixed: true }, errors[1]!]} onSelect={() => {}} />);
    await expect.element(getByRole('group', { name: '1 thing to fix' })).toBeVisible();
    await expect.element(getByRole('button', { name: 'Class name Write a name. Fixed' })).toBeVisible();
    expect(box.offsetHeight).toBe(height);
    await update(<ErrorSummary errors={errors.map((each) => ({ ...each, fixed: true }))} onSelect={() => {}} title="Look at this once more" />);
    await expect.element(getByRole('group', { name: 'All fixed' })).toBeVisible();
    await expect.element(getByRole('status')).toHaveTextContent('All fixed');
    expect(box.offsetHeight).toBe(height);
    await expectNoAxeProblems(container);
  });

  it('hata kalmayınca kutu da kalmaz', async () => {
    const { container, update } = await render(<ErrorSummary errors={errors} />, adult);
    await update(<ErrorSummary errors={[]} />);
    await expect.poll(() => container.querySelector('.ds-error-summary')).toBeNull();
  });

  it('dokunma satırı 48 px, komşusuna 8 px, basılı köşe kutunun köşesiyle eş merkezlidir', async () => {
    const { container, getByRole } = await render(<ErrorSummary errors={errors} onSelect={() => {}} />, adult);
    const [box, row] = [container.querySelector('.ds-error-summary')!, getByRole('button', { name: 'Pick a level.' }).element()];
    expect(row.getBoundingClientRect().height).toBeGreaterThanOrEqual(48);
    expect(row.getBoundingClientRect().top - getByRole('button', { name: 'Class name Write a name.' }).element().getBoundingClientRect().bottom).toBeGreaterThanOrEqual(8);
    const outside = row.getBoundingClientRect().left - box.getBoundingClientRect().left;
    const [big, small] = [box, row].map((element) => parseFloat(getComputedStyle(element).borderTopLeftRadius)) as [number, number];
    expect(small).toBeCloseTo(Math.max(0, big - outside), 0);
    expect(box.getBoundingClientRect().bottom - row.getBoundingClientRect().bottom).toBeCloseTo(outside, 0);
  });

  it('cümle her satırda adın altındadır: kısa ve uzun satır aynı düzende okunur', async () => {
    const long = { name: 'mail', label: 'Second teacher', message: 'Add the part after the sign, then send the invitation once more to the same address.' };
    const { container } = await render(
      <div style={{ inlineSize: 320 }}>
        <ErrorSummary errors={[errors[0]!, long]} onSelect={() => {}} />
      </div>,
      adult,
    );
    const rows = [...container.querySelectorAll('.ds-error-summary__words')].map((words) => [...words.children].map((part) => part.getBoundingClientRect()) as [DOMRect, DOMRect]);
    for (const [name, message] of rows) {
      expect(message.top).toBeGreaterThanOrEqual(name.bottom);
      expect(message.left).toBe(name.left);
    }
  });

  it('dar kapta ve uzun kelimede taşmaz', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 200 }}>
        <ErrorSummary errors={[{ name: 'mail', label: 'Kindergartenlehrerinnenverband', message: 'Write the address again, without spaces.' }]} onSelect={() => {}} />
      </div>,
      adult,
    );
    expect(container.scrollWidth).toBeLessThanOrEqual(container.clientWidth);
    expect(container.querySelector('.ds-error-summary')!.scrollWidth).toBeLessThanOrEqual(200);
  });

  it('erişilebilirlik kurallarına uyar', async () => {
    const { container } = await render(<ErrorSummary errors={errors} onSelect={() => {}} />, adult);
    await expectNoAxeProblems(container);
  });

  describe('çocuk ekranında', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    beforeEach(() => resetWarnings());
    afterEach(() => warn.mockClear());
    it('geliştiriciyi uyarır', async () => {
      await render(<ErrorSummary errors={errors} />, { audience: 'child' });
      expect(warn.mock.calls.flat().join('\n')).toContain('ErrorSummary yetişkin içindir');
    });
  });
});
