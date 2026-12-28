import { page, userEvent } from 'vitest/browser';
import { textareaSizes } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ActionBar } from '../ActionBar/ActionBar.tsx';
import { Button } from '../Button/Button.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { Textarea } from './Textarea.tsx';

const heights = (container: Element) => [...container.querySelectorAll('.ds-field__box')].map((box) => Math.round(box.getBoundingClientRect().height));
const lines = (count: number) => Array.from({ length: count }, (_, index) => `Line ${index + 1}`).join('\n');

describe('Textarea', () => {
  it('etiketi, açıklaması ve sonucu alana bağlıdır', async () => {
    const { getByLabelText } = await render(<Textarea label="What did you see?" description="Two sentences are enough." status="not-yet" message="Add one more sentence." />);
    const field = getByLabelText('What did you see?');
    await expect.element(field).toHaveAccessibleDescription('Two sentences are enough. Add one more sentence.');
    expect(field.element().hasAttribute('aria-invalid')).toBe(false);
  });

  it('Enter yeni satır açar, denetimli de denetimsiz de çalışır', async () => {
    const onChange = vi.fn();
    const { getByLabelText, update } = await render(<Textarea label="Story" onChange={onChange} />);
    await userEvent.click(getByLabelText('Story'));
    await userEvent.keyboard('A cat.{Enter}A tower.');
    expect(onChange).toHaveBeenLastCalledWith('A cat.\nA tower.');
    await update(<Textarea label="Story" value="A bridge." onChange={onChange} />);
    await expect.element(getByLabelText('Story')).toHaveValue('A bridge.');
  });

  it('yazıyla uzar, en çok satırdan sonra içeride kayar', async () => {
    const { container, getByLabelText, update } = await render(<Textarea label="Story" minRows={2} maxRows={4} value={lines(1)} />);
    const [two] = heights(container);
    await update(<Textarea label="Story" minRows={2} maxRows={4} value={lines(3)} />);
    const [three] = heights(container);
    await update(<Textarea label="Story" minRows={2} maxRows={4} value={lines(9)} />);
    const [most] = heights(container);
    expect([three! - two!, most! - two!]).toEqual([27, 54]);
    const field = getByLabelText('Story').element();
    expect(field.scrollHeight).toBeGreaterThan(field.clientHeight);
  });

  it('tek satırla başlayınca aynı boydaki alanla eşit yüksekliktedir', async () => {
    const { container } = await render(
      textareaSizes.flatMap((size) => [<Textarea key={size} size={size} label={size} minRows={1} />, <TextField key={`${size} line`} size={size} label={`${size} line`} />]),
    );
    expect(heights(container)).toEqual([48, 48, 56, 56]);
  });

  it('boşluğuna basınca da yazmaya başlanır', async () => {
    const { container, getByLabelText } = await render(<Textarea label="Story" size="lg" />);
    await userEvent.click(container.querySelector('.ds-field__box')!, { position: { x: 4, y: 20 } });
    await expect.element(getByLabelText('Story')).toHaveFocus();
  });

  it('Tab ile gelinen kutunun hiçbir satırı yapışkan çubuğun arkasında kalmaz', async () => {
    await page.viewport(390, 664);
    await render(
      <SafeAreaScreen
        footer={
          <ActionBar testID="bar">
            <Button>Save</Button>
          </ActionBar>
        }
      >
        {[1, 2, 3, 4, 5, 6].map((day) => (
          <Textarea key={day} label={`Day ${day}`} />
        ))}
      </SafeAreaScreen>,
    );
    const bar = page.getByTestId('bar').element();
    const hidden: number[] = [];
    for (let day = 1; day <= 6; day++) {
      await userEvent.tab();
      // Yarısı görünen alan bir sonraki karede yerine kayar.
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      const box = document.activeElement!.closest('.ds-field__box')!;
      hidden.push(Math.max(0, Math.round(box.getBoundingClientRect().bottom - bar.getBoundingClientRect().top)));
    }
    expect(hidden).toEqual([0, 0, 0, 0, 0, 0]);
    window.scrollTo(0, 0);
    await page.viewport(414, 896);
  });

  it('kalan harfi yazar, alan dolunca bir kez söyler', async () => {
    const { container, getByLabelText, getByText } = await render(<Textarea label="Note" maxLength={6} defaultValue="Hell" />);
    await expect.element(getByText('2 characters left')).toBeVisible();
    const status = container.querySelector('[role="status"]')!;
    expect(status.textContent).toBe('');
    await userEvent.click(getByLabelText('Note'));
    await userEvent.keyboard('{End}o Ada');
    await expect.element(getByLabelText('Note')).toHaveValue('Hello ');
    expect(status.textContent).toBe('The field is full.');
  });

  it('kapalıyken ve yalnızca okunurken değişmez', async () => {
    const { getByLabelText } = await render(
      <>
        <Textarea label="Closed" disabled defaultValue="A cat." />
        <Textarea label="Read" readOnly defaultValue="A cat." />
      </>,
    );
    await expect.element(getByLabelText('Closed')).toBeDisabled();
    await userEvent.click(getByLabelText('Read'));
    await userEvent.keyboard('x');
    await expect.element(getByLabelText('Read')).toHaveValue('A cat.');
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <Textarea label="Default" placeholder="I saw a…" />
        <Textarea label="Not yet" status="not-yet" message="Add one more sentence." />
        <Textarea label="Correct" status="correct" message="Your story has two sentences." />
        <Textarea label="Limit" maxLength={4} defaultValue="Moon" />
        <Textarea label="Read only" readOnly value="A cat." />
        <Textarea label="Disabled" disabled value="A cat." />
      </>,
    );
    await expectNoAxeProblems(container);
  });

  it('alandan çıkınca yazılanla haber verir', async () => {
    const onBlur = vi.fn();
    const { getByLabelText } = await render(<Textarea label="Story" onBlur={onBlur} />);
    await userEvent.fill(getByLabelText('Story', { exact: true }), 'A cat.');
    expect(onBlur).not.toHaveBeenCalled();
    await userEvent.keyboard('{Tab}');
    expect(onBlur).toHaveBeenCalledExactlyOnceWith('A cat.');
  });
});
