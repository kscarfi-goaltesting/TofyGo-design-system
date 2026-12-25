import { page, userEvent } from 'vitest/browser';
import { comboboxSizes } from '@ds/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchGap, touchSize } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Combobox, type ComboboxProps } from './Combobox.tsx';

const options = ['Ankara', 'Iğdır', 'Isparta', 'İstanbul', 'Işık', 'Şişli'].map((label) => ({ value: label, label }));
const combobox = (props: Partial<ComboboxProps> = {}) => <Combobox label="City" placeholder="Type a city" options={options} {...props} />;
const field = () => page.getByRole('combobox', { name: 'City' });
const names = () => page.getByRole('option').elements().map((row) => row.textContent);
const closed = () => expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
const status = () => document.querySelector('[role="status"]')!.textContent;

describe('Combobox', () => {
  beforeEach(() => page.viewport(1024, 768));
  afterEach(() => page.viewport(414, 896));

  it('yazdıkça süzer, ok tuşu ve Enter ile seçer', async () => {
    const onChange = vi.fn();
    const onSearch = vi.fn();
    const { play } = await render(combobox({ onChange }));
    await userEvent.type(field(), 'ank');
    await expect.poll(names).toEqual(['Ankara']);
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(field()).toHaveAttribute('aria-activedescendant');
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('Ankara');
    expect(play).toHaveBeenLastCalledWith('select');
    await expect.element(field()).toHaveValue('Ankara');
    await closed();
    await expect.element(field()).toHaveFocus();
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('Türkçe harfi tanır: "ışık" ve "isik" Işık’ı, "İstanbul" ve "istanbul" İstanbul’u bulur', async () => {
    await render(combobox());
    for (const [text, name] of [['ışık', 'Işık'], ['isik', 'Işık'], ['İstanbul', 'İstanbul'], ['istanbul', 'İstanbul'], ['sisli', 'Şişli']] as const) {
      await userEvent.fill(field(), text);
      await expect.poll(() => names()[0]).toBe(name);
    }
  });

  it('sonuç sayısını bir kez, kendi cümlemizle söyler', async () => {
    await render(combobox());
    await userEvent.type(field(), 'i');
    await expect.poll(status).toBe('5 results');
    await userEvent.type(field(), 'zzz');
    await expect.poll(status).toBe('No match. Try fewer letters.');
    await expect.element(page.getByRole('option')).toHaveTextContent('No match. Try fewer letters.');
    // React Aria'nın kendi sayısı ayrıca okunmaz.
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(document.querySelector('[role="log"]')?.textContent ?? '').toBe('');
  });

  it('butonla bütün liste açılır; yeniden açıp Enter’a basmak seçimi değiştirmez', async () => {
    const onChange = vi.fn();
    await render(combobox({ defaultValue: 'Isparta', onChange }));
    await userEvent.click(page.getByRole('button', { name: 'Open the list City' }));
    await expect.poll(() => names().length).toBe(options.length);
    await expect.element(page.getByRole('option', { name: 'Isparta' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Escape}');
    await closed();
    await userEvent.keyboard('{Enter}');
    expect(onChange).not.toHaveBeenCalled();
    await expect.element(field()).toHaveValue('Isparta');
  });

  it('listede olmayan yazı kalmaz: alandan çıkınca seçili ad geri gelir', async () => {
    const onChange = vi.fn();
    await render(combobox({ defaultValue: 'Ankara', onChange }));
    await userEvent.type(field(), 'xyz');
    await userEvent.tab();
    await expect.element(field()).toHaveValue('Ankara');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('temizleme butonu seçimi ve yazıyı siler, imleç alanda kalır', async () => {
    const onChange = vi.fn();
    await render(combobox({ defaultValue: 'Ankara', onChange }));
    await userEvent.click(page.getByRole('button', { name: 'Clear' }));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(null);
    await expect.element(field()).toHaveValue('');
    await expect.element(field()).toHaveFocus();
    await expect.element(page.getByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  });

  it('sunucudan gelen listeyi süzmez, beklerken söyler, seçilenin adını unutmaz', async () => {
    const onSearch = vi.fn();
    const onChange = vi.fn();
    const school = (label: string) => ({ value: label, label });
    const { update } = await render(combobox({ options: [school('Hill School')], onSearch, onChange }));
    await userEvent.type(field(), 'h');
    expect(onSearch).toHaveBeenLastCalledWith('h');
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(field()).toHaveAttribute('aria-activedescendant');
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenLastCalledWith('Hill School');
    await userEvent.fill(field(), 'gar');
    await update(combobox({ options: [], loading: true, onSearch, onChange }));
    await expect.poll(status).toBe('Loading the list');
    // Aranan yazıya uymasa da sunucunun verdiği satır görünür; eski seçim listeye karışmaz.
    await update(combobox({ options: [school('River School')], onSearch, onChange }));
    await expect.poll(names).toEqual(['River School']);
    await userEvent.tab();
    await expect.element(field()).toHaveValue('Hill School');
  });

  it('liste açıkken dışarı dokunmak yalnızca listeyi kapatır', async () => {
    const behind = vi.fn();
    await render(
      <>
        {combobox()}
        <div style={{ marginTop: 500 }}>
          <Button onPress={behind}>Behind</Button>
        </div>
      </>,
    );
    const button = page.getByRole('button', { name: 'Behind' }).element().getBoundingClientRect();
    await userEvent.type(field(), 'a');
    await expect.element(page.getByRole('listbox')).toBeVisible();
    await expect.poll(() => document.querySelector('[inert]')).not.toBeNull();
    await userEvent.click(document.body, { position: { x: button.x + 10, y: button.y + 10 } });
    await closed();
    expect(behind).not.toHaveBeenCalled();
    await expect.poll(() => document.querySelector('[inert]')).toBeNull();
    await userEvent.click(page.getByRole('button', { name: 'Behind' }));
    expect(behind).toHaveBeenCalledOnce();
  });

  it('dar pencerede de liste alanın yanında kalır', async () => {
    await page.viewport(390, 760);
    await render(combobox());
    await userEvent.type(field(), 'a');
    await expect.element(page.getByRole('listbox')).toBeVisible();
    expect(document.querySelector('.ds-overlay')!.getAttribute('data-form')).toBe('anchored');
  });

  it('boylar ölçekle aynı, içindeki butonlar 48 px alandan basılır', async () => {
    const { container } = await render(comboboxSizes.map((size) => <Combobox key={size} size={size} label={size} options={options} defaultValue="Ankara" />));
    expect([...container.querySelectorAll('.ds-field__box')].map((box) => box.getBoundingClientRect().height)).toEqual([32, 40, 48, 56]);
    for (const button of container.querySelectorAll('button')) expect(touchSize(button).height).toBeGreaterThanOrEqual(48);
  });

  it('kapalıyken ve salt okunurken değişmez', async () => {
    const { container } = await render(
      <>
        <Combobox label="Off" options={options} defaultValue="Ankara" disabled />
        <Combobox label="Read" options={options} defaultValue="Ankara" readOnly />
      </>,
    );
    await expect.element(page.getByRole('combobox', { name: 'Off' })).toBeDisabled();
    await expect.element(page.getByRole('combobox', { name: 'Read' })).toHaveAttribute('readonly');
    expect(container.querySelector('button')).toBeNull();
  });

  it('kapalı alanın oku açık alandakiyle aynı hizadadır, hapta da', async () => {
    const { container } = await render(
      (['rounded', 'pill'] as const).flatMap((shape) => [false, true].map((disabled) => <Combobox key={`${shape} ${disabled}`} label="City" options={options} shape={shape} disabled={disabled} />)),
    );
    const ends = [...container.querySelectorAll('.ds-field__box')].map((box) => Math.round(box.getBoundingClientRect().right - box.querySelector('svg')!.getBoundingClientRect().right));
    expect(ends[1]).toBe(ends[0]);
    expect(ends[3]).toBe(ends[2]);
  });

  it('formda seçilenin değeri gönderilir', async () => {
    const { container } = await render(<form>{combobox({ name: 'city', options: [{ value: '06', label: 'Ankara' }], defaultValue: '06' })}</form>);
    expect(new FormData(container.querySelector('form')!).get('city')).toBe('06');
  });

  it('erişilebilirlik sorunu yok: kapalı, açık ve boş sonuç', async () => {
    await render(combobox({ status: 'danger', message: 'Choose the city.', description: 'For the map' }), { audience: 'adult' });
    await expect.element(field()).toHaveAccessibleDescription('For the map Choose the city.');
    await expect.element(field()).toHaveAttribute('aria-invalid', 'true');
    await expectNoAxeProblems(document.body);
    await userEvent.type(field(), 'a');
    await expect.element(page.getByRole('listbox')).toBeVisible();
    await expect.poll(() => document.querySelector('[inert]')).not.toBeNull();
    await expect.poll(() => document.querySelector('.ds-overlay')!.getAnimations({ subtree: true }).length).toBe(0);
    await expectNoAxeProblems(document.body);
  });

  it('temizle ile aç arasında 8 px, ok ile kenar arasında 28 px kalır', async () => {
    const { container } = await render(<Combobox label="City" shape="rounded" options={[{ value: 'van', label: 'Van' }]} defaultValue="van" />);
    const buttons = [...container.querySelectorAll('.ds-field__box button')];
    expect(buttons).toHaveLength(2);
    expect(touchGap(buttons)).toBeGreaterThanOrEqual(8);
    const box = container.querySelector('.ds-field__box')!.getBoundingClientRect();
    const arrow = buttons[1]!.querySelector('.ds-icon')!.getBoundingClientRect();
    expect(box.right - arrow.x - arrow.width / 2).toBeCloseTo(28, 0);
  });

  it('bin seçenekte yüz satır çizilir; sonu yazmaya devam etmeyi söyler, seçilen ad durur', async () => {
    const onChange = vi.fn();
    const many = Array.from({ length: 1000 }, (_, index) => ({ value: String(index), label: `City ${index}` }));
    await render(combobox({ options: many, defaultValue: '777', onChange }));
    await expect.element(field()).toHaveValue('City 777');
    await userEvent.fill(field(), 'city');
    await expect.poll(() => names().length).toBe(100);
    await expect.poll(status).toBe('Keep typing to see more.');
    const notice = page.getByRole('dialog').or(page.elementLocator(document.querySelector('.ds-overlay')!)).getByText('Keep typing to see more.');
    await expect.element(notice).toBeInTheDocument();
    await userEvent.fill(field(), 'city 99');
    await expect.poll(() => names().length).toBe(19);
    await expect.element(notice).not.toBeInTheDocument();
    await expect.poll(status).toContain('19');
    // Yarım yazı bırakılınca listede çizilmeyen seçim geri gelir.
    await userEvent.fill(field(), 'nowhere');
    await userEvent.tab();
    await expect.element(field()).toHaveValue('City 777');
    expect(onChange).not.toHaveBeenCalled();
  });
});
