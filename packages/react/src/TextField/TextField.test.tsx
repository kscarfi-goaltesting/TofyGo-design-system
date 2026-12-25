import { useState } from 'react';
import { userEvent } from 'vitest/browser';
import { controlSizes } from '@ds/core';
import { MailIcon } from '@ds/icons';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { TextField } from './TextField.tsx';

describe('TextField', () => {
  it('alan dolunca neden yazılmadığını söyler, sınır yoksa bölge de yoktur', async () => {
    const { container, getByLabelText } = await render(
      <>
        <TextField label="Class" maxLength={4} defaultValue="Ow" />
        <TextField label="School" />
      </>,
    );
    const [status, ...rest] = container.querySelectorAll('[role="status"]');
    expect(rest).toEqual([]);
    await userEvent.click(getByLabelText('Class'));
    await userEvent.keyboard('{End}l');
    expect(status!.textContent).toBe('');
    await userEvent.keyboard('s');
    await expect.element(getByLabelText('Class')).toHaveValue('Owls');
    expect(status!.textContent).toBe('The field is full.');
  });

  it('etiketi, açıklaması ve sonucu alana bağlıdır', async () => {
    const { getByLabelText } = await render(<TextField label="Email" description="One report a week." status="danger" message="Add the part after the @ sign." />, { audience: 'adult' });
    const field = getByLabelText('Email');
    await expect.element(field).toHaveAccessibleDescription('One report a week. Add the part after the @ sign.');
    await expect.element(field).toHaveAttribute('aria-invalid', 'true');
  });

  it('sonucu olmayan alanın cümlesi ikonsuzdur; `status="default"` yazmak hiç yazmamakla aynıdır', async () => {
    const { container } = await render(
      <>
        <TextField label="One" message="Read it once more." />
        <TextField label="Two" message="Read it once more." status="default" />
        <TextField label="Three" message="Read it once more." status="not-yet" />
      </>,
    );
    expect([...container.querySelectorAll('.ds-field__message')].map((message) => message.querySelectorAll('svg').length)).toEqual([0, 0, 1]);
  });

  it('çocuğa "geçersiz" denmez', async () => {
    const { getByLabelText } = await render(<TextField label="Word" status="not-yet" message="Not yet. Listen once more." />);
    expect(getByLabelText('Word').element().hasAttribute('aria-invalid')).toBe(false);
  });

  it('yazılanı bildirir, denetimli de denetimsiz de çalışır', async () => {
    const onChange = vi.fn();
    const { getByLabelText, update } = await render(<TextField label="Class" defaultValue="Blue" onChange={onChange} />);
    await userEvent.type(getByLabelText('Class'), ' Whales');
    expect(onChange).toHaveBeenLastCalledWith('Blue Whales');
    await update(<TextField label="Class" value="Red" onChange={onChange} />);
    await expect.element(getByLabelText('Class')).toHaveValue('Red');
  });

  it('kalan harfi söyler', async () => {
    const { getByText } = await render(<TextField label="Class" maxLength={12} defaultValue="Blue" />);
    await expect.element(getByText('8 characters left')).toBeVisible();
  });

  it('butonla aynı yüksekliktedir', async () => {
    const { container } = await render(controlSizes.map((size) => <TextField key={size} size={size} label={size} />));
    const heights = [...container.querySelectorAll('.ds-field__box')].map((box) => box.getBoundingClientRect().height);
    expect(heights).toEqual([32, 40, 48, 56, 64]);
  });

  it('kapalıyken ikon ve birim yazıyla birlikte solar', async () => {
    const { container } = await render(<TextField label="Goal" icon={MailIcon} suffix="words" defaultValue="20" disabled />, { theme: 'dark' });
    const inks = ['input', 'svg', '.ds-field__suffix'].map((part) => getComputedStyle(container.querySelector(part)!).color);
    expect(new Set(inks).size, inks.join(' ')).toBe(1);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <TextField label="Default" placeholder="Example" />
        <TextField label="Not yet" status="not-yet" message="Add a number." />
        <TextField label="Correct" status="correct" message="This works." />
        <TextField label="Read only" readOnly value="Example" />
        <TextField label="Disabled" disabled value="Example" />
      </>,
    );
    await expectNoAxeProblems(container);
  });

  it('alandan çıkınca haber verir; gelen uyarı basılan butonu yerinden kaydırmaz', async () => {
    const onSave = vi.fn();
    function Form() {
      const [note, setNote] = useState('');
      return (
        <>
          <TextField label="Email" status={note ? 'not-yet' : 'default'} message={note} onBlur={(text) => setNote(text.includes('@') ? '' : 'Add the part after the @ sign.')} />
          <button onClick={onSave}>Save</button>
        </>
      );
    }
    const { getByLabelText, getByRole } = await render(<Form />, { audience: 'adult' });
    await userEvent.fill(getByLabelText('Email'), 'name');
    await userEvent.click(getByRole('button', { name: 'Save' }));
    await expect.element(getByLabelText('Email')).toHaveAccessibleDescription('Add the part after the @ sign.');
    expect(onSave).toHaveBeenCalledOnce();
  });

  it('birim tek satırda durur, dar alanda da harf harf kırılmaz', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 160 }}>
        <TextField label="Goal" suffix="words" defaultValue="a very long value" />
      </div>,
    );
    const suffix = container.querySelector('.ds-field__suffix')!;
    expect(suffix.getBoundingClientRect().height).toBeLessThan(2 * parseFloat(getComputedStyle(suffix).fontSize));
  });
});
