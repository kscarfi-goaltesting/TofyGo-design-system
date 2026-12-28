import { userEvent } from 'vitest/browser';
import { checkboxSizes } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Checkbox } from './Checkbox.tsx';

describe('Checkbox', () => {
  it('adı, açıklaması ve sonucu kutuya bağlıdır', async () => {
    const { getByRole } = await render(<Checkbox label="I agree to the terms" description="Two short pages." status="danger" message="Tick this box to go on." />, { audience: 'adult' });
    const box = getByRole('checkbox', { name: 'I agree to the terms', exact: true });
    await expect.element(box).toHaveAccessibleDescription('Two short pages. Tick this box to go on.');
    await expect.element(box).toHaveAttribute('aria-invalid', 'true');
  });

  it('çocuğa "geçersiz" denmez', async () => {
    const { getByRole } = await render(<Checkbox label="I read it" status="not-yet" message="Read it once more." />);
    expect(getByRole('checkbox').element().hasAttribute('aria-invalid')).toBe(false);
  });

  it('satırın neresine dokunulsa işaretlenir, ikinci dokunuş geri alır', async () => {
    const onChange = vi.fn();
    const { getByRole, container } = await render(<Checkbox label="Show the words too" onChange={onChange} />);
    const row = container.querySelector('.ds-choice')!;
    const { width, height } = row.getBoundingClientRect();
    await userEvent.click(row, { position: { x: width - 24, y: 2 } });
    await expect.element(getByRole('checkbox')).toBeChecked();
    await userEvent.click(row, { position: { x: 24, y: height - 2 } });
    await expect.element(getByRole('checkbox')).not.toBeChecked();
    expect(onChange.mock.calls).toEqual([[true], [false]]);
  });

  it('klavyede Tab ile gelinir, Boşluk işaretler', async () => {
    const { getByRole } = await render(<Checkbox label="Show the words too" />);
    await userEvent.tab();
    await expect.element(getByRole('checkbox')).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect.element(getByRole('checkbox')).toBeChecked();
  });

  it('odak halkası cümlesi olan satırda ikisini birlikte sarar, cümlenin üstünden geçmez', async () => {
    const { container } = await render(<Checkbox label="I agree" status="danger" message="Tick this box." />);
    await userEvent.keyboard('{Tab}');
    const [root, row] = ['.ds-checkbox', '.ds-choice'].map((name) => container.querySelector(name)!);
    expect([getComputedStyle(root!, '::after').outlineStyle, getComputedStyle(row!).outlineStyle]).toEqual(['solid', 'none']);
    // Halka satırınkiyle aynı enden geçer.
    expect(parseFloat(getComputedStyle(root!, '::after').width)).toBeCloseTo(row!.getBoundingClientRect().width, 0);
  });

  it('denetimli kullanımda değeri ekran belirler', async () => {
    const onChange = vi.fn();
    const { getByRole, update } = await render(<Checkbox label="Weekly report" checked={false} onChange={onChange} />);
    await userEvent.click(getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
    await expect.element(getByRole('checkbox')).not.toBeChecked();
    await update(<Checkbox label="Weekly report" checked onChange={onChange} />);
    await expect.element(getByRole('checkbox')).toBeChecked();
  });

  it('yarım işaret ekran okuyucuya söylenir ve dokununca kaybolmaz: onu ekran kaldırır', async () => {
    const onChange = vi.fn();
    const { getByRole, update } = await render(<Checkbox label="Whole class" indeterminate checked={false} onChange={onChange} />);
    await expect.element(getByRole('checkbox')).toBePartiallyChecked();
    await userEvent.click(getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
    await expect.element(getByRole('checkbox')).toBePartiallyChecked();
    await update(<Checkbox label="Whole class" checked onChange={onChange} />);
    await expect.element(getByRole('checkbox')).not.toBePartiallyChecked();
    await expect.element(getByRole('checkbox')).toBeChecked();
  });

  it('seçme sesi ve hafif titreşim ister', async () => {
    const { getByRole, play } = await render(<Checkbox label="Show the words too" />);
    await userEvent.click(getByRole('checkbox'));
    expect(play.mock.calls).toEqual([['select']]);
  });

  it('kapalıyken işaretlenmez, ses çıkarmaz ve Tab onu atlar', async () => {
    const onChange = vi.fn();
    const { getByRole, play, container } = await render(<Checkbox label="Show the words too" disabled onChange={onChange} />);
    await userEvent.click(container.querySelector('.ds-choice')!, { force: true });
    await userEvent.tab();
    await expect.element(getByRole('checkbox')).toBeDisabled();
    await expect.element(getByRole('checkbox')).not.toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
    expect(play).not.toHaveBeenCalled();
  });

  it('form gönderilince değeri gider, boş kutu gitmez, zorunlu kutu formu tutar', async () => {
    const { container, getByRole } = await render(
      <form>
        <Checkbox label="Terms" name="terms" value="yes" required />
        <Checkbox label="Weekly report" name="report" />
      </form>,
    );
    const form = container.querySelector('form')!;
    expect(form.checkValidity()).toBe(false);
    await userEvent.click(getByRole('checkbox', { name: 'Terms' }));
    expect(form.checkValidity()).toBe(true);
    expect([...new FormData(form)]).toEqual([['terms', 'yes']]);
  });

  it('her boyda satır en az 48 px, kutu ölçekteki boydadır', async () => {
    const { container } = await render(checkboxSizes.map((size) => <Checkbox key={size} size={size} label={size} />));
    expect([...container.querySelectorAll('.ds-choice')].map((row) => row.getBoundingClientRect().height)).toEqual([48, 48, 56]);
    expect([...container.querySelectorAll('.ds-choice-box')].map((box) => box.getBoundingClientRect().width)).toEqual([24, 28, 32]);
  });

  it('köşesi yuvarlak markada da kutu daireye dönmez', async () => {
    const { container } = await render(checkboxSizes.map((size) => <Checkbox key={size} size={size} label={size} defaultChecked />));
    for (const box of container.querySelectorAll<HTMLElement>('.ds-choice-box')) expect(parseFloat(getComputedStyle(box).borderTopLeftRadius) / box.offsetWidth).toBeLessThan(0.35);
  });

  it('kutu öbür alanlarla aynı hizada durur, basılı ton taşınca sayfa kaymaz', async () => {
    const { container } = await render(<Checkbox label="Show the words too" />);
    const left = (selector: string) => container.querySelector(selector)!.getBoundingClientRect().left;
    expect(left('.ds-choice-box')).toBe(left('.ds-checkbox'));
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <Checkbox label="Default" />
        <Checkbox label="Picked" defaultChecked description="With a description." />
        <Checkbox label="Some are picked" indeterminate />
        <Checkbox label="Not yet" status="not-yet" message="Tick this box to go on." />
        <Checkbox label="Correct" status="correct" message="Good reading." defaultChecked />
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled, picked" disabled defaultChecked />
      </>,
    );
    await expectNoAxeProblems(container);
  });
});

it('gizli ad ekranda yer kaplamaz ama okunur', async () => {
  const screen = await render(<Checkbox label="Select Deniz" hideLabel />);
  const box = screen.getByRole('checkbox', { name: 'Select Deniz' });
  await expect.element(box).toBeInTheDocument();
  expect(screen.container.querySelector('.ds-choice__text')!.getBoundingClientRect().width).toBeLessThanOrEqual(1);
});
