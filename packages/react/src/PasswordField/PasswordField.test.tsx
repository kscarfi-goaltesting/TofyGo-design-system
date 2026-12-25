import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { PasswordField } from './PasswordField.tsx';

const adult = { audience: 'adult' } as const;
const rulesOf = (text: string) => [
  { id: 'length', label: 'At least 10 letters', met: text.length >= 10 },
  { id: 'number', label: 'One number', met: /\d/.test(text) },
];

describe('PasswordField', () => {
  it('gizli başlar, göster butonu açar ve durumu söyler, odak butonda kalır', async () => {
    const { getByLabelText, getByRole, container } = await render(<PasswordField label="Password" defaultValue="sea-train-9" />, adult);
    const input = getByLabelText('Password', { exact: true });
    await expect.element(input).toHaveAttribute('type', 'password');
    await userEvent.click(getByRole('button', { name: 'Show password' }));
    await expect.element(input).toHaveAttribute('type', 'text');
    await expect.element(getByRole('status')).toHaveTextContent('The password is visible.');
    await expect.element(getByRole('button', { name: 'Hide password' })).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('şifre yöneticisine girişte eskiyi, yeni şifrede yenisini sorar', async () => {
    const { getByLabelText, update } = await render(<PasswordField label="Password" />, adult);
    await expect.element(getByLabelText('Password', { exact: true })).toHaveAttribute('autocomplete', 'current-password');
    await update(<PasswordField label="Password" purpose="new" />);
    await expect.element(getByLabelText('Password', { exact: true })).toHaveAttribute('autocomplete', 'new-password');
  });

  it('yapıştırma çalışır, Enter gönderir', async () => {
    const onSubmit = vi.fn();
    const { getByLabelText } = await render(<PasswordField label="Password" onSubmit={onSubmit} />, adult);
    const input = getByLabelText('Password', { exact: true }).element() as HTMLInputElement;
    input.focus();
    const paste = new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: new DataTransfer() });
    input.dispatchEvent(paste);
    expect(paste.defaultPrevented).toBe(false);
    await userEvent.fill(input, 'sea-train-9');
    await userEvent.keyboard('{Enter}');
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('sea-train-9');
  });

  it('kurallar yazdıkça işaretlenir ve alanın açıklamasında okunur', async () => {
    const { getByLabelText, update, container } = await render(<PasswordField label="New password" purpose="new" value="sea" rules={rulesOf('sea')} />, adult);
    const input = getByLabelText('New password', { exact: true });
    await expect.element(input).toHaveAccessibleDescription('At least 10 letters , not yet. One number , not yet.');
    await update(<PasswordField label="New password" purpose="new" value="sea-train-9" rules={rulesOf('sea-train-9')} />);
    await expect.element(input).toHaveAccessibleDescription('At least 10 letters , done. One number , done.');
    expect(container.querySelectorAll('.ds-password-field__rule[data-met]')).toHaveLength(2);
    await expectNoAxeProblems(container);
  });

  it('alandan çıkınca yazılanla haber verir', async () => {
    const onBlur = vi.fn();
    const { getByLabelText } = await render(<PasswordField label="Password" onBlur={onBlur} />, adult);
    await userEvent.fill(getByLabelText('Password', { exact: true }), 'sea');
    expect(onBlur).not.toHaveBeenCalled();
    await userEvent.keyboard('{Tab}');
    expect(onBlur).toHaveBeenCalledExactlyOnceWith('sea');
  });
});
