import { userEvent } from 'vitest/browser';
import { ControlGroupContext, controlSizes, resetWarnings } from '@ds/core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { CopyButton } from './CopyButton.tsx';

const code = 'RIVER 27';
const link = 'https://example.com/join/4A?code=RIVER27&from=school-letter';
const failed = 'It did not copy. Select the text and copy it.';
const adult = { audience: 'adult' } as const;
/** Pano reddeder. Hata konsola da yazılır, testin çıktısını doldurmasın. */
const refusing = () => {
  const error = vi.spyOn(console, 'error').mockImplementation(() => {});
  const clipboard = vi.fn((_text: string) => Promise.reject(new Error('kapalı')));
  return { error, clipboard };
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('CopyButton', () => {
  it('kopyalar ve "Copied" der; adı değişmez, 1,5 saniye sonra ilk hâline döner', async () => {
    const clipboard = vi.fn();
    const onCopied = vi.fn();
    const { getByRole, play } = await render(<CopyButton value={code} label="Copy class code" onCopied={onCopied} />, { ...adult, clipboard });
    const button = getByRole('button', { name: 'Copy class code', exact: true });
    await expect.element(getByRole('status')).toHaveTextContent('');
    await userEvent.click(button);
    await expect.element(getByRole('status')).toHaveTextContent('Copied');
    await expect.element(button).toHaveAttribute('data-copied');
    expect(clipboard.mock.calls).toEqual([[code]]);
    expect(onCopied).toHaveBeenCalledOnce();
    expect(play.mock.calls).toEqual([['tap']]);
    await expect.poll(() => button.element().hasAttribute('data-copied'), { timeout: 3000 }).toBe(false);
    await expect.element(getByRole('status')).toHaveTextContent('');
  });

  it('iki sözün uzununa yer ayırır: söz değişince genişlik ve boy değişmez', async () => {
    const { getByRole, container } = await render(
      <Stack direction="horizontal" gap="xs">
        <CopyButton value={code} label="Copy" />
        <CopyButton value={code} label="Copy the class code" />
      </Stack>,
      { ...adult, clipboard: () => {} },
    );
    await document.fonts.ready;
    for (const name of ['Copy', 'Copy the class code']) {
      const button = getByRole('button', { name, exact: true });
      const before = button.element().getBoundingClientRect();
      // İki söz üst üstedir: buton ikisinin toplamı kadar değil, uzunu kadar geniştir.
      const { paddingInlineStart } = getComputedStyle(button.element());
      const words = [...button.element().children].map((part) => part.getBoundingClientRect().width);
      expect(words).toHaveLength(2);
      expect(before.width).toBeLessThanOrEqual(Math.max(...words) + 2 * Number.parseFloat(paddingInlineStart) + 8);
      await userEvent.click(button);
      await expect.element(button).toHaveAttribute('data-copied');
      const after = button.element().getBoundingClientRect();
      expect([after.width, after.height, after.x]).toEqual([before.width, before.height, before.x]);
      // Görünen söz butonun içinde kalır.
      for (const words of button.element().querySelectorAll('.ds-button__label')) expect(words.scrollWidth).toBeLessThanOrEqual(words.clientWidth + 1);
    }
    // Giden söz beklemez: iki söz üst üste okunmaz.
    expect(getComputedStyle(container.querySelector('[data-copied] .ds-copy-button__label')!).opacity).toBe('0');
    await expect.poll(() => getComputedStyle(container.querySelector('[data-copied] .ds-copy-button__copied')!).opacity).toBe('1');
  });

  it('sağlayıcı pano vermediyse tarayıcınınkini kullanır', async () => {
    const own = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
    const { getByRole } = await render(<CopyButton value={link} label="Copy invite link" />, adult);
    await userEvent.click(getByRole('button'));
    await expect.element(getByRole('status')).toHaveTextContent('Copied');
    expect(own.mock.calls).toEqual([[link]]);
  });

  it('pano reddederse cümle ve metin altta durur, metin seçili gelir', async () => {
    const { clipboard, error } = refusing();
    const onCopied = vi.fn();
    const { getByRole, getByText, container } = await render(<CopyButton value={link} label="Copy invite link" onCopied={onCopied} />, { ...adult, clipboard });
    const button = getByRole('button', { name: 'Copy invite link' });
    await userEvent.click(button);
    await expect.element(getByText(failed)).toBeVisible();
    // Sonradan gelen cümle ancak baştan duran bölgede duyurulur.
    expect(getByText(failed).element().closest('[aria-live="polite"]')).not.toBeNull();
    // Yetişkinin hatası kırmızıdır, sarı "henüz değil" çocuğundur. Yanında uyarı ikonu durur.
    const said = container.querySelector('.ds-field__said')!;
    expect(said).toHaveAttribute('data-status', 'danger');
    expect(said.querySelector('.ds-icon')).toHaveAttribute('data-tone', 'danger');
    await expect.element(button).toHaveAccessibleDescription(failed);
    expect(getSelection()?.toString()).toBe(link);
    // Cümlenin yeri kayarak açılır, metin onunla birlikte iner.
    await expect.poll(() => container.querySelector('.ds-copy-button__value')!.getBoundingClientRect().top).toBeGreaterThan(button.element().getBoundingClientRect().bottom);
    expect(onCopied).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
  });

  it('yeniden denenince cümle yeniden gelir, kopyalanınca kalkar', async () => {
    const { clipboard } = refusing();
    const { getByRole, getByText, container } = await render(<CopyButton value={code} label="Copy class code" />, { ...adult, clipboard });
    const button = getByRole('button');
    await userEvent.click(button);
    await expect.element(getByText(failed)).toBeVisible();
    const first = container.querySelector('.ds-field__said');
    await userEvent.click(button);
    await expect.poll(() => container.querySelector('.ds-field__said:not([inert])')).not.toBe(first);
    await expect.element(getByText(failed)).toBeVisible();
    clipboard.mockResolvedValue(undefined as never);
    await userEvent.click(button);
    await expect.element(getByRole('status')).toHaveTextContent('Copied');
    await expect.poll(() => container.querySelector('.ds-field__said, .ds-copy-button__value')).toBeNull();
    await expect.element(button).not.toHaveAccessibleDescription();
  });

  it('yazısız hâlinde adı okuyucuya söyler, metin zaten yanında yazdığı için yalnızca cümle gelir', async () => {
    const { clipboard } = refusing();
    const { getByRole, getByText, container } = await render(<CopyButton iconOnly value={code} label="Copy class code" />, { ...adult, clipboard });
    const button = getByRole('button', { name: 'Copy class code' });
    const { width, height } = button.element().getBoundingClientRect();
    expect(width).toBe(height);
    await expect.element(button).toHaveAttribute('data-variant', 'quiet');
    await expect.element(button).toHaveTextContent('');
    await userEvent.click(button);
    await expect.element(getByText(failed)).toBeVisible();
    expect(container.querySelector('.ds-copy-button__value')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('yazısız butonun cümlesi yanına gelir: kod da buton da yerinden oynamaz; yanına sığmazsa alta iner', async () => {
    const { clipboard } = refusing();
    const row = (value: string) => (
      <div style={{ inlineSize: 342 }}>
        <Stack direction="horizontal" gap="xs" align="center">
          <span data-testid="kod">{value}</span>
          <CopyButton iconOnly value={value} label="Copy class code" />
        </Stack>
        <p data-testid="altta">4A</p>
      </div>
    );
    const { getByRole, getByText, getByTestId, update } = await render(row(code), { ...adult, clipboard });
    const button = getByRole('button').element();
    const places = () => [button, getByTestId('kod').element(), getByTestId('altta').element()].map((part) => part.getBoundingClientRect().toJSON() as DOMRect);
    const before = places();
    await userEvent.click(button);
    await expect.element(getByText(failed)).toBeVisible();
    expect(places()).toEqual(before);
    expect(getByText(failed).element().getBoundingClientRect().left).toBeGreaterThan(before[0]!.right);

    await update(row('RIVER 27 RIVER 27 RIVER 27'));
    expect(getByText(failed).element().getBoundingClientRect().top).toBeGreaterThanOrEqual(button.getBoundingClientRect().bottom);
  });

  it('kapalıyken kopyalamaz ama odak alır', async () => {
    const clipboard = vi.fn();
    const { getByRole, play } = await render(<CopyButton value={code} label="Copy class code" disabled />, { ...adult, clipboard });
    await userEvent.keyboard('{Tab}');
    await expect.element(getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(clipboard).not.toHaveBeenCalled();
    expect(play).not.toHaveBeenCalled();
    await expect.element(getByRole('button')).toHaveAttribute('aria-disabled', 'true');
  });

  it('boylar 32, 40, 48, 56 ve 64 px; dokunma alanı hep en az 48 px, grubun boyu öne geçer', async () => {
    const { getByTestId } = await render(
      <Stack gap="lg">
        {controlSizes.map((size) => (
          <Stack key={size} direction="horizontal" gap="lg">
            <CopyButton size={size} testID={size} value={code} label="Copy" />
            <CopyButton size={size} testID={`${size}-icon`} value={code} label="Copy" iconOnly />
          </Stack>
        ))}
        <ControlGroupContext value={{ shape: 'pill', size: 'sm' }}>
          <CopyButton size="xl" testID="grouped" value={code} label="Copy" />
        </ControlGroupContext>
      </Stack>,
      adult,
    );
    for (const suffix of ['', '-icon']) {
      const buttons = controlSizes.map((size) => getByTestId(`${size}${suffix}`).element());
      expect(buttons.map((button) => button.getBoundingClientRect().height)).toEqual([32, 40, 48, 56, 64]);
      for (const { width, height } of buttons.map(touchSize)) expect(Math.min(width, height)).toBeGreaterThanOrEqual(48);
    }
    const grouped = getByTestId('grouped').element();
    expect(grouped.getBoundingClientRect().height).toBe(40);
    expect(grouped).toHaveClass('ds-pill');
  });

  it('dar kapta taşmaz: yazı alt satıra iner, uzun bağlantı kutusunda bölünür', async () => {
    const { clipboard } = refusing();
    const { container, getByRole } = await render(
      <div style={{ inlineSize: 200 }} data-testid="kap">
        <CopyButton value={link} label="Copy the invite link for the families of class 4A" />
      </div>,
      { ...adult, clipboard },
    );
    await userEvent.click(getByRole('button'));
    await expect.poll(() => container.querySelector('.ds-copy-button__value')).not.toBeNull();
    const kap = container.querySelector('[data-testid="kap"]')!.getBoundingClientRect();
    for (const part of container.querySelectorAll('.ds-copy-button, .ds-button, .ds-field__said, .ds-copy-button__value')) expect(part.getBoundingClientRect().right).toBeLessThanOrEqual(kap.right + 0.5);
    expect(getByRole('button').element().getBoundingClientRect().height).toBeGreaterThan(48);
  });

  it('`className` dıştaki kutuya, `id` ve `ref` butona iner', async () => {
    const ref = vi.fn();
    const { container, getByRole } = await render(<CopyButton ref={ref} id="kod" className="yer" value={code} label="Copy class code" />, adult);
    expect(container.querySelector('.yer')).toHaveClass('ds-copy-button');
    expect(getByRole('button').element().id).toBe('kod');
    expect(ref).toHaveBeenCalledWith(getByRole('button').element());
  });

  it('çocuk ekranında geliştiriciyi uyarır', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<CopyButton value={code} label="Copy class code" />, adult);
    expect(warn).not.toHaveBeenCalled();
    await render(<CopyButton value={code} label="Copy class code" />, { audience: 'child' });
    expect(warn.mock.calls.flat().join()).toContain('CopyButton yetişkin içindir');
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <Stack gap="xs">
        <CopyButton value={code} label="Copy class code" />
        <CopyButton value={link} label="Copy invite link" variant="quiet" />
        <CopyButton value={code} label="Copy the code again" iconOnly />
        <CopyButton value={code} label="Copy later" disabled />
      </Stack>,
      adult,
    );
    await expectNoAxeProblems(container);
  });
});
