import { userEvent } from 'vitest/browser';
import { searchFieldSizes } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { SearchField } from './SearchField.tsx';

describe('SearchField', () => {
  it('arama alanıdır, yazılanı bildirir ve Enter ile aratır', async () => {
    const onChange = vi.fn();
    const onSubmit = vi.fn();
    const { getByRole } = await render(<SearchField label="Search words" onChange={onChange} onSubmit={onSubmit} />);
    const field = getByRole('searchbox', { name: 'Search words' });
    await userEvent.type(field, 'cat');
    expect(onChange).toHaveBeenLastCalledWith('cat');
    await userEvent.keyboard('{Enter}');
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('cat');
  });

  it('silme butonu yalnızca yazı varken durur; silince imleç alanda kalır', async () => {
    const onChange = vi.fn();
    const { getByRole, play } = await render(<SearchField label="Search words" defaultValue="cat" onChange={onChange} />);
    const clear = getByRole('button', { name: 'Clear search' });
    await clear.click();
    expect(onChange).toHaveBeenCalledExactlyOnceWith('');
    expect(play).toHaveBeenCalledWith('tap');
    await expect.element(clear).not.toBeInTheDocument();
    await expect.element(getByRole('searchbox')).toHaveFocus();
  });

  it('dolu alanda Esc yalnızca yazıyı siler, çevresine ancak boşken ulaşır', async () => {
    const outside = vi.fn();
    const { getByRole } = await render(
      <div role="presentation" onKeyDown={(event) => outside(event.key)}>
        <SearchField label="Search words" defaultValue="cat" />
      </div>,
    );
    await userEvent.click(getByRole('searchbox'));
    await userEvent.keyboard('{Escape}');
    await expect.element(getByRole('searchbox')).toHaveValue('');
    expect(outside).not.toHaveBeenCalled();
    await userEvent.keyboard('{Escape}');
    expect(outside).toHaveBeenCalledExactlyOnceWith('Escape');
  });

  it('sonuç sayısı söylenir; sonuç yoksa ne yapılacağı yazar', async () => {
    const { container, getByText, getByRole, update } = await render(<SearchField label="Search words" value="ca" resultCount={2} />);
    const status = container.querySelector('[role="status"]')!;
    expect(status.textContent).toBe('2 results');
    await update(<SearchField label="Search words" value="cax" resultCount={0} />);
    expect(status.textContent).toBe('');
    await expect.element(getByText('No match. Try a shorter word.')).toBeVisible();
    await expect.element(getByRole('searchbox')).toHaveAccessibleDescription('No match. Try a shorter word.');
    await update(<SearchField label="Search words" value="cax" resultCount={0} emptyMessage="No match. Try the first letter." />);
    await expect.element(getByText('No match. Try the first letter.')).toBeVisible();
  });

  it('boş aramada "sonuç yok" denmez', async () => {
    const { container } = await render(<SearchField label="Search words" value="" resultCount={0} />);
    expect(container.querySelector('.ds-field__message')!.textContent).toBe('');
  });

  it('uzun aramada büyüteç yerini ambleme bırakır ve durum söylenir', async () => {
    const { container, getByText } = await render(<SearchField label="Search words" value="cat" resultCount={0} loading />);
    expect(container.querySelector('.ds-spinner')).toBeNull();
    await expect.element(getByText('Searching…')).toBeInTheDocument();
    expect(container.querySelector('.ds-spinner')).not.toBeNull();
    // Eski aramanın "sonuç yok" cümlesi yeni arama sürerken kalmaz, yeri kapanınca gider.
    await expect.poll(() => container.querySelector('.ds-field__message')!.textContent).toBe('');
  });

  it('butonla aynı yüksekliktedir, silme butonu her boyda 48 px alandan basılır', async () => {
    const { container } = await render(searchFieldSizes.map((size) => <SearchField key={size} size={size} label={size} defaultValue="cat" />));
    expect([...container.querySelectorAll('.ds-field__box')].map((box) => box.getBoundingClientRect().height)).toEqual([32, 40, 48, 56]);
    for (const button of container.querySelectorAll('button')) {
      const { width, height } = touchSize(button);
      expect(Math.min(width, height)).toBeGreaterThanOrEqual(48);
    }
  });

  it('kapalıyken yazılmaz ve silinmez', async () => {
    const { container, getByRole } = await render(<SearchField label="Search words" disabled defaultValue="cat" />);
    await expect.element(getByRole('searchbox')).toBeDisabled();
    expect(container.querySelector('button')).toBeNull();
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <SearchField label="Default" placeholder="Type a word" />
        <SearchField label="Hidden" hideLabel defaultValue="cat" />
        <SearchField label="Empty" value="cax" resultCount={0} />
        <SearchField label="Disabled" disabled value="cat" />
      </>,
    );
    await expectNoAxeProblems(container);
  });
});
