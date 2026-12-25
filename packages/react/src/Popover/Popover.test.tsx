import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Text } from '../Text/Text.tsx';
import { Popover, type PopoverProps } from './Popover.tsx';

const word = (props: Partial<PopoverProps> = {}) => (
  <Popover trigger={<Button>About this word</Button>} title="Suitcase" {...props}>
    <Text>You put your clothes in it.</Text>
  </Popover>
);

describe('Popover', () => {
  afterEach(() => page.viewport(414, 896));

  it('butonuyla açılır, Escape ile kapanır ve odak butona döner', async () => {
    await page.viewport(1024, 768);
    const onOpenChange = vi.fn();
    const { getByRole } = await render(word({ onOpenChange }));
    const button = getByRole('button', { name: 'About this word' });
    await expect.element(button).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(button);
    await expect.element(page.getByRole('dialog', { name: 'Suitcase' })).toBeVisible();
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    await userEvent.keyboard('{Escape}');
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
    await expect.element(button).toHaveFocus();
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('kapatma butonu ve dışarıya dokunmak kapatır', async () => {
    await page.viewport(1024, 768);
    const { getByRole } = await render(word());
    await userEvent.click(getByRole('button', { name: 'About this word' }));
    await userEvent.click(page.getByRole('button', { name: 'Close', exact: true }));
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(getByRole('button', { name: 'About this word' }));
    await expect.element(page.getByRole('dialog')).toBeVisible();
    await userEvent.click(document.body, { position: { x: 900, y: 700 } });
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
  });

  it('dar pencerede alttan gelen panel olur', async () => {
    await page.viewport(390, 760);
    const { getByRole } = await render(word());
    await userEvent.click(getByRole('button', { name: 'About this word' }));
    const dialog = page.getByRole('dialog', { name: 'Suitcase' });
    await expect.element(dialog).toHaveAttribute('data-form', 'sheet');
    await expect.poll(() => dialog.element().querySelector('.ds-overlay__panel')!.getBoundingClientRect().bottom).toBeCloseTo(760, 0);
  });

  it('dışarıdan yönetilir ve erişilebilirlik sorunu yoktur', async () => {
    await page.viewport(1024, 768);
    const onOpenChange = vi.fn();
    await render(word({ open: true, onOpenChange, size: 'md' }));
    const dialog = page.getByRole('dialog', { name: 'Suitcase' });
    await expect.element(dialog).toBeVisible();
    await expect.poll(() => dialog.element().getAnimations({ subtree: true }).length).toBe(0);
    await expectNoAxeProblems(document.body);
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
    await expect.element(dialog).toBeVisible();
  });
});
