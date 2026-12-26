import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { expect, it, vi } from 'vitest';
import { render } from '../../test/render.tsx';
import {
  Checkbox, CheckboxGroup, Combobox, DatePicker, NumberInput, NumberPad, PasswordField, PinInput, RadioGroup, RangeSlider, SearchField, SegmentedControl, Select, Slider, Switch, TagInput, Textarea, TextField, TimePicker,
} from '../index.ts';

const options = [
  { value: 'a', label: 'Ant' },
  { value: 'b', label: 'Bee' },
];
const form = () => document.querySelector('form')!;
const sent = () => Object.fromEntries([...new Set(new FormData(form()).keys())].map((name) => [name, new FormData(form()).getAll(name).join('+')]));
const input = (label: string) => document.querySelector<HTMLInputElement>(`[data-testid="${label}"]`)!;
const reset = () => userEvent.click(page.getByRole('button', { name: 'Reset' }));

/** Kişinin ekranda gördüğü: girişin değeri değil, çizilen işaret ve yazı. */
const seen = () => ({
  texts: ['text', 'area', 'search', 'password', 'number', 'pin', 'combo', 'date', 'time', 'pad'].map((name) => input(name).value),
  cells: [...document.querySelectorAll('.ds-pin-input__cell')].map((cell) => cell.textContent).join(''),
  tags: [...document.querySelectorAll('.ds-tag-input__text')].map((tag) => tag.textContent),
  select: input('select').textContent,
  marks: [...document.querySelectorAll('.ds-choice')].filter((choice) => choice.querySelector('.ds-state')!.hasAttribute('data-visible')).map((choice) => choice.querySelector('.ds-choice__label')!.textContent),
  segment: document.querySelector('.ds-segmented-control__segment[data-selected]')!.textContent,
  sliders: [...document.querySelectorAll('.ds-slider__value')].map((value) => value.textContent),
});

// On dokuz alan tek tek doldurulur: yüklü makinede sınırı aşmasın.
it('Reset bütün alanları ilk değerine döndürür; ekran ile form aynı şeyi söyler', { timeout: 30_000 }, async () => {
  const { play } = await render(
    <form>
      <TextField label="Text" name="text" testID="text" defaultValue="Deniz" />
      <Textarea label="Area" name="area" testID="area" defaultValue="Hello" />
      <SearchField label="Search" name="search" testID="search" />
      <PasswordField label="Password" name="password" testID="password" />
      <NumberInput label="Number" name="number" testID="number" defaultValue={2} />
      <PinInput label="Pin" name="pin" testID="pin" defaultValue="12" />
      <NumberPad label="Pad" name="pad" testID="pad" defaultValue="7" />
      <Checkbox label="Check" name="check" />
      <Switch label="Switch" name="switch" defaultChecked />
      <CheckboxGroup label="Boxes" name="boxes" options={[{ value: 'x', label: 'Box X' }, { value: 'y', label: 'Box Y' }]} defaultValue={['x']} />
      <RadioGroup label="Radio" name="radio" options={[{ value: 'p', label: 'Radio P' }, { value: 'q', label: 'Radio Q' }]} defaultValue="p" />
      <SegmentedControl label="Segment" name="segment" options={options} defaultValue="a" />
      <Select label="Select" name="select" testID="select" options={options} defaultValue="a" />
      <Combobox label="Combo" name="combo" testID="combo" options={options} defaultValue="a" />
      <DatePicker label="Date" name="date" testID="date" defaultValue="2026-12-23" />
      <TimePicker label="Time" name="time" testID="time" defaultValue="18:30" />
      <TagInput label="Tags" name="tags" testID="tags" defaultValue={['Art']} />
      <Slider label="Slider" name="slider" max={10} defaultValue={3} />
      <RangeSlider label="Range" name="range" max={10} defaultValue={[2, 8]} />
      <button type="reset">Reset</button>
    </form>,
  );
  const first = { screen: seen(), form: sent() };
  expect(first.form).toEqual({
    text: 'Deniz', area: 'Hello', search: '', password: '', number: '2', pin: '12', pad: '7', switch: 'on', boxes: 'x', radio: 'p', segment: 'a', select: 'a', combo: 'a', date: '2026-12-23', time: '18:30', tags: 'Art', slider: '3', range: '2+8',
  });

  for (const [name, text] of Object.entries({ text: 'Ada', area: 'Bye', search: 'cat', password: 'secret', number: '9', pin: '3456', pad: '42', date: '99/99/2026', time: '12:00' })) await userEvent.fill(input(name), text);
  // Sayfa kayınca açık liste kapanır. Alan önce görünür yere gelir, kaydırma biter, sonra yazılır.
  input('combo').scrollIntoView({ block: 'center' });
  await new Promise((settled) => requestAnimationFrame(() => requestAnimationFrame(settled)));
  await userEvent.fill(input('combo'), 'Bee');
  await expect.element(page.getByRole('option', { name: 'Bee' })).toBeInTheDocument();
  await userEvent.keyboard('{ArrowDown}{Enter}');
  await userEvent.type(input('tags'), 'Food{Enter}');
  for (const name of ['Check', 'Switch', 'Box X', 'Box Y', 'Radio Q']) await userEvent.click(page.getByLabelText(name, { exact: true }).first());
  await userEvent.click(document.querySelectorAll('.ds-segmented-control__segment')[1]!);
  input('select').focus();
  await userEvent.keyboard('b');
  document.querySelectorAll<HTMLInputElement>('.ds-slider__input')[0]!.focus();
  await userEvent.keyboard('{ArrowRight}{ArrowRight}');
  document.querySelectorAll<HTMLInputElement>('.ds-slider__input')[2]!.focus();
  await userEvent.keyboard('{ArrowLeft}');
  await expect.poll(() => sent()).toMatchObject({ text: 'Ada', number: '9', check: 'on', boxes: 'y', radio: 'q', segment: 'b', select: 'b', combo: 'b', date: '', time: '12:00', tags: 'Art+Food', slider: '5', range: '2+7' });

  play.mockClear();
  await reset();
  await expect.poll(() => ({ screen: seen(), form: sent() })).toEqual(first);
  // Yalnızca basılan butonun sesi: alanlar kendileri seçim sesi çıkarmaz.
  expect(play.mock.calls.filter(([name]) => name === 'select')).toEqual([]);
  await expect.element(page.getByText('Enter the date', { exact: false })).not.toBeInTheDocument();
});

it('dışarıdan yönetilen alan ilk değerini uygulamadan ister; uygulama vermezse ekran ile form yine aynıdır', async () => {
  const change = vi.fn();
  function Held() {
    const [name, setName] = useState('Deniz');
    const [on, setOn] = useState(false);
    return (
      <form>
        <TextField label="Text" name="text" testID="text" value={name} onChange={setName} />
        <Checkbox label="Check" name="check" checked={on} onChange={setOn} />
        <Checkbox label="Stays" name="stays" checked={on} onChange={change} />
        <button type="reset">Reset</button>
      </form>
    );
  }
  await render(<Held />);
  await userEvent.fill(input('text'), 'Ada');
  await userEvent.click(page.getByLabelText('Check'));
  await expect.poll(sent).toEqual({ text: 'Ada', check: 'on', stays: 'on' });
  await reset();
  await expect.poll(sent).toEqual({ text: 'Deniz' });
  expect(change).toHaveBeenLastCalledWith(false);

  function Stubborn() {
    return (
      <form>
        <Stay />
        <button type="reset">Reset</button>
      </form>
    );
  }
  function Stay() {
    const [on, setOn] = useState(false);
    return <Switch label="Locked" name="locked" checked={on} onChange={(next) => next && setOn(true)} />;
  }
  await render(<Stubborn />);
  await userEvent.click(page.getByLabelText('Locked'));
  await userEvent.click(page.getByRole('button', { name: 'Reset' }).last());
  const stubborn = [...document.forms].at(-1)!;
  await expect.poll(() => new FormData(stubborn).get('locked')).toBe('on');
  expect(stubborn.querySelector('.ds-switch')).toHaveAttribute('data-on');
});

it('uygulama sıfırlamayı durdurduysa ve başka bir form sıfırlandıysa alan değişmez; dışarıda duran alan kendi formunu izler', async () => {
  let blocked = true;
  await render(
    <>
      <form id="first" onReset={(event) => blocked && event.preventDefault()}>
        <TextField label="Text" name="text" testID="text" />
        <button type="reset">Reset</button>
      </form>
      <TextField label="Outside" name="outside" testID="outside" form="first" />
      <form>
        <TextField label="Other" name="other" testID="other" />
      </form>
    </>,
  );
  for (const name of ['text', 'outside', 'other']) await userEvent.fill(input(name), 'Ada');
  const values = () => ['text', 'outside', 'other'].map((name) => input(name).value);
  await reset();
  await new Promise((done) => setTimeout(done, 50));
  expect(values()).toEqual(['Ada', 'Ada', 'Ada']);
  blocked = false;
  await reset();
  await expect.poll(values).toEqual(['', '', 'Ada']);
});
