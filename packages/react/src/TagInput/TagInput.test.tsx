import { createRef } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchGap, touchSize } from '../../test/render.tsx';
import { TagInput, type TagInputProps } from './TagInput.tsx';

const tagInput = (props: Partial<TagInputProps> = {}) => <TagInput label="Subjects" placeholder="Type a subject" {...props} />;
const field = () => page.getByLabelText('Subjects', { exact: true }).and(page.elementLocator(document.querySelector('.ds-field__control')!));
/** Alandaki etiketler. Çıkan etiketin solan görüntüsü (`inert`) sayılmaz. */
const tags = () => [...document.querySelectorAll('.ds-tag-input__tag:not([inert]) .ds-tag-input__text')].map((tag) => tag.textContent);
const said = () => document.querySelector('.ds-field__foot [role="status"]')!.textContent;
const paste = (text: string) => {
  const clipboardData = new DataTransfer();
  clipboardData.setData('text', text);
  const event = new ClipboardEvent('paste', { bubbles: true, cancelable: true });
  // Firefox kurucuya verilen `clipboardData` değerini almaz.
  Object.defineProperty(event, 'clipboardData', { value: clipboardData });
  document.querySelector('input')!.dispatchEvent(event);
};

describe('TagInput', () => {
  beforeEach(() => page.viewport(1024, 768));
  afterEach(() => page.viewport(414, 896));

  it('Enter ve virgül ekler, ses verir ve okunur; alan boşalır', async () => {
    const onChange = vi.fn();
    const { play } = await render(tagInput({ onChange }));
    await userEvent.type(field(), 'Art{Enter}');
    expect(onChange).toHaveBeenLastCalledWith(['Art']);
    await expect.poll(said).toBe('Added: Art');
    expect(play).toHaveBeenLastCalledWith('select');
    await userEvent.type(field(), 'Food,');
    expect(onChange).toHaveBeenLastCalledWith(['Art', 'Food']);
    await expect.element(field()).toHaveValue('');
    expect(tags()).toEqual(['Art', 'Food']);
  });

  it('yapıştırılan liste ayrılır, alandan çıkınca yarım kalan yazı da eklenir', async () => {
    await render(tagInput());
    await userEvent.click(field());
    paste('Art, Food\nMusic');
    await expect.poll(tags).toEqual(['Art', 'Food', 'Music']);
    await userEvent.type(field(), 'Farm');
    await userEvent.tab();
    await expect.poll(tags).toEqual(['Art', 'Food', 'Music', 'Farm']);
  });

  it('boş alanda geri tuşu son etiketi kaldırır ve okunur; yazı varken yalnızca yazıyı siler', async () => {
    const { play } = await render(tagInput({ defaultValue: ['Art', 'Food'] }));
    await userEvent.type(field(), 'x{Backspace}');
    expect(tags()).toEqual(['Art', 'Food']);
    await userEvent.keyboard('{Backspace}');
    await expect.poll(tags).toEqual(['Art']);
    await expect.poll(said).toBe('Removed: Food');
    expect(play).toHaveBeenLastCalledWith('tap');
    await expect.element(field()).toHaveFocus();
  });

  it('butonla kaldırınca odak komşu etikete, son etikette alana geçer', async () => {
    await render(tagInput({ defaultValue: ['Art', 'Food', 'Music'] }));
    await userEvent.click(page.getByRole('button', { name: 'Remove Food' }));
    await expect.poll(tags).toEqual(['Art', 'Music']);
    await expect.element(page.getByRole('row', { name: 'Music' })).toHaveFocus();
    await userEvent.click(page.getByRole('button', { name: 'Remove Music' }));
    await expect.element(page.getByRole('row', { name: 'Art' })).toHaveFocus();
    await userEvent.click(page.getByRole('button', { name: 'Remove Art' }));
    await expect.poll(tags).toEqual([]);
    await expect.element(field()).toHaveFocus();
  });

  it('etiketler tek Tab durağıdır; ok tuşuyla gezilir, Delete kaldırır', async () => {
    await render(tagInput({ defaultValue: ['Art', 'Food', 'Music'] }));
    await userEvent.tab();
    await expect.element(page.getByRole('row', { name: 'Art' })).toHaveFocus();
    await expect.element(page.getByRole('row', { name: 'Art' })).toHaveAccessibleDescription('Press Delete to remove it.');
    await userEvent.keyboard('{ArrowRight}{Delete}');
    await expect.poll(tags).toEqual(['Art', 'Music']);
    await expect.element(page.getByRole('row', { name: 'Music' })).toHaveFocus();
    await userEvent.tab();
    await expect.element(field()).toHaveFocus();
  });

  it('Home ve End uçlara götürür, geri tuşu da kaldırır; basılı tutulan tuş tek etiket kaldırır', async () => {
    await render(tagInput({ defaultValue: ['Art', 'Food', 'Music', 'Farm'] }));
    await userEvent.tab();
    await userEvent.keyboard('{End}');
    await expect.element(page.getByRole('row', { name: 'Farm' })).toHaveFocus();
    await userEvent.keyboard('{Home}{Backspace}');
    await expect.poll(tags).toEqual(['Food', 'Music', 'Farm']);
    await expect.element(page.getByRole('row', { name: 'Food' })).toHaveFocus();
    document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', repeat: true, bubbles: true, cancelable: true }));
    expect(tags()).toEqual(['Food', 'Music', 'Farm']);
  });

  it('aynı etiket ve sınır eklenmez, nedeni yazar; yazılan kaybolmaz', async () => {
    const onChange = vi.fn();
    await render(tagInput({ defaultValue: ['Işık', 'Food'], max: 3, onChange }));
    await userEvent.fill(field(), 'IŞIK');
    await userEvent.keyboard('{Enter}');
    await expect.element(field()).toHaveAccessibleDescription(/Already on the list: IŞIK/);
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.type(field(), 'Art{Enter}');
    await userEvent.type(field(), 'Farm{Enter}');
    await expect.element(field()).toHaveAccessibleDescription(/You can add up to 3\./);
    await expect.element(field()).toHaveValue('Farm');
    expect(tags()).toEqual(['Işık', 'Food', 'Art']);
  });

  it('öneriden seçince bir kez eklenir, alan boşalır ve eklenen bir daha önerilmez', async () => {
    const onChange = vi.fn();
    await render(tagInput({ suggestions: ['Food', 'Farm', 'Işık'], onChange }));
    await userEvent.type(field(), 'fo');
    await expect.element(page.getByRole('option')).toHaveTextContent('Food');
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(field()).toHaveAttribute('aria-activedescendant');
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(['Food']);
    await expect.element(field()).toHaveValue('');
    expect(tags()).toEqual(['Food']);
    await userEvent.type(field(), 'f');
    await expect.poll(() => page.getByRole('option').elements().map((row) => row.textContent)).toEqual(['Farm']);
    await userEvent.click(page.getByRole('option', { name: 'Farm' }));
    expect(onChange).toHaveBeenLastCalledWith(['Food', 'Farm']);
    await expect.element(field()).toHaveFocus();
    await userEvent.fill(field(), 'isik');
    await expect.element(page.getByRole('option')).toHaveTextContent('Işık');
  });

  it('ilk harfte ve sonuçsuz aramadan dönünce de açılır; yazı silinince kapanır', async () => {
    await render(tagInput({ suggestions: ['Food', 'Farm'] }));
    await userEvent.click(field());
    await userEvent.keyboard('f');
    await expect.poll(() => page.getByRole('option').elements().length).toBe(2);
    await userEvent.keyboard('x');
    await expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
    await userEvent.keyboard('{Backspace}');
    await expect.poll(() => page.getByRole('option').elements().length).toBe(2);
    await userEvent.keyboard('{Backspace}');
    await expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
  });

  it('listede olmayan da eklenir', async () => {
    const onChange = vi.fn();
    await render(tagInput({ suggestions: ['Food'], onChange }));
    await userEvent.type(field(), 'Fossils{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(['Fossils']);
    await userEvent.type(field(), 'Fo');
    await userEvent.tab();
    expect(onChange).toHaveBeenLastCalledWith(['Fossils', 'Fo']);
  });

  it('dışarıdan yönetilen değer onaylanmadan değişmez', async () => {
    const { update } = await render(tagInput({ value: ['Art'] }));
    await userEvent.click(page.getByRole('button', { name: 'Remove Art' }));
    expect(tags()).toEqual(['Art']);
    await update(tagInput({ value: [] }));
    expect(tags()).toEqual([]);
  });

  it('boş ve etiketli alan aynı yüksekliktedir, sığmayan alt satıra iner; kaldırma alanı 48 px', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 320 }}>
        <TagInput label="a" />
        <TagInput label="b" defaultValue={['Art']} />
        <TagInput label="c" size="lg" />
        <TagInput label="d" size="lg" defaultValue={['Art']} />
        <TagInput label="e" defaultValue={['Animals', 'Weather', 'Science', 'Music']} />
      </div>,
    );
    const heights = [...container.querySelectorAll('.ds-field__box')].map((box) => box.getBoundingClientRect().height);
    expect(heights.slice(0, 4)).toEqual([48, 48, 56, 56]);
    expect(heights[4]).toBeGreaterThan(48);
    expect(touchSize(container.querySelector('button')!)).toMatchObject({ width: 48, height: 48 });
  });

  it('salt okunurken liste olarak okunur, kapalıyken değişmez', async () => {
    const { container } = await render(
      <>
        <TagInput label="Read" readOnly defaultValue={['Art', 'Food']} />
        <TagInput label="Off" disabled defaultValue={['Art']} />
      </>,
    );
    expect(page.getByRole('list', { name: 'Read' }).getByRole('listitem').elements()).toHaveLength(2);
    expect(container.querySelector('button')).toBeNull();
    await expect.element(page.getByRole('textbox')).toBeDisabled();
  });

  it('formda her etiket ayrı gönderilir', async () => {
    const { container } = await render(<form>{tagInput({ name: 'subject', defaultValue: ['Art', 'Food'] })}</form>);
    expect(new FormData(container.querySelector('form')!).getAll('subject')).toEqual(['Art', 'Food']);
  });

  it('erişilebilirlik sorunu yok', async () => {
    await render(
      <>
        {tagInput({ defaultValue: ['Art', 'Food'], suggestions: ['Farm'], description: 'Up to three.' })}
        <TagInput label="Empty" status="not-yet" message="Add one." />
        <TagInput label="Read" readOnly defaultValue={['Art']} />
        <TagInput label="Off" disabled defaultValue={['Art']} />
      </>,
      { audience: 'adult' },
    );
    await expect.element(field()).toHaveAccessibleDescription('Up to three. Press Enter after each one.');
    await expectNoAxeProblems(document.body);
  });

  it('dolu satırın altında boş satır açılmaz; yazmaya gelince yer açılır', async () => {
    const { container, getByRole } = await render(
      <div style={{ inlineSize: 260 }}>
        <TagInput label="Subjects" defaultValue={['Animals', 'Weather']} />
      </div>,
    );
    const box = container.querySelector('.ds-field__box')!;
    expect(box.getBoundingClientRect().height).toBe(48);
    await userEvent.click(box);
    expect(box.getBoundingClientRect().height).toBeGreaterThan(48);
    expect(getByRole('textbox').element().getBoundingClientRect().width).toBeGreaterThanOrEqual(80);
    await userEvent.tab();
    await vi.waitFor(() => expect(box.getBoundingClientRect().height).toBe(48));
  });

  it('kaldırma alanları arasında yan yana da alt alta da 8 px kalır', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 260 }}>
        <TagInput label="a" defaultValue={['Animals', 'Weather', 'Science', 'Music', 'Art']} />
        <TagInput label="b" size="lg" defaultValue={['Animals', 'Weather', 'Science', 'Music', 'Art']} />
      </div>,
    );
    for (const box of container.querySelectorAll('.ds-field__box')) expect(touchGap([...box.querySelectorAll('button')])).toBeGreaterThanOrEqual(8);
  });

  it('dolu satırın sonuna dokununca son kelime silinmez, yazılan yer açılır', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 260 }}>
        <TagInput label="Subjects" defaultValue={['Animals', 'Weather']} />
      </div>,
    );
    const last = [...container.querySelectorAll('.ds-tag-input__tag')].at(-1)!.getBoundingClientRect();
    const past = document.elementFromPoint(last.right + 3, last.top + last.height / 2)!;
    expect(past.closest('button')).toBeNull();
    await userEvent.click(past);
    await expect.element(field()).toHaveFocus();
    expect(tags()).toEqual(['Animals', 'Weather']);
  });

  it('salt okunurken de ref, id ve testID aynı öğededir', async () => {
    const ref = createRef<HTMLInputElement>();
    await render(tagInput({ readOnly: true, defaultValue: ['Art'], ref, id: 'subjects', testID: 'subjects-field' }));
    expect(ref.current).toBe(document.getElementById('subjects'));
    expect(ref.current).toBe(document.querySelector('[data-testid="subjects-field"]'));
    ref.current!.focus();
    expect(document.activeElement).toBe(ref.current);
  });

  it('yapıştırılan listeden sığmayanların hepsi alanda bekler', async () => {
    await render(tagInput({ max: 2, defaultValue: ['Art'] }));
    await userEvent.click(field());
    paste('Food, Music, Farm');
    await expect.poll(tags).toEqual(['Art', 'Food']);
    await expect.element(field()).toHaveValue('Music, Farm');
  });
});
