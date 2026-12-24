import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Collapsible } from './Collapsible.tsx';

describe('Collapsible', () => {
  it('basınca açılır, yazısı değişir ve haber verir', async () => {
    const onOpenChange = vi.fn();
    const { getByRole, getByText, container } = await render(
      <Collapsible label="Show the words" openLabel="Hide the words" onOpenChange={onOpenChange}>
        suitcase, ticket, map
      </Collapsible>,
    );
    const button = getByRole('button', { name: 'Show the words' });
    await expect.element(button).toHaveAttribute('aria-expanded', 'false');
    await expect.element(getByText('suitcase, ticket, map')).not.toBeVisible();
    expect(touchSize(button.element()).height).toBeGreaterThanOrEqual(48);
    await userEvent.click(button);
    await expect.element(getByRole('button', { name: 'Hide the words' })).toHaveAttribute('aria-expanded', 'true');
    await expect.element(getByText('suitcase, ticket, map')).toBeVisible();
    expect(onOpenChange.mock.calls).toEqual([[true]]);
    await expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);
    await expectNoAxeProblems(container);
  });

  it('kapalı içerik sayfada aranınca açılır', async () => {
    const { getByRole, getByText } = await render(<Collapsible label="Show more">A long way home</Collapsible>);
    const panel = getByText('A long way home').element().closest('[hidden]')!;
    expect(panel.getAttribute('hidden')).toBe('until-found');
    panel.dispatchEvent(new Event('beforematch', { bubbles: true }));
    await expect.element(getByRole('button', { name: 'Show more' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('denetimli kullanımda ekran belirler; klavyeyle de açılır', async () => {
    const onOpenChange = vi.fn();
    const { getByRole, update } = await render(<Collapsible label="Show more" open={false} onOpenChange={onOpenChange}>Text</Collapsible>);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(onOpenChange.mock.calls).toEqual([[true]]);
    await expect.element(getByRole('button')).toHaveAttribute('aria-expanded', 'false');
    await update(<Collapsible label="Show more" open onOpenChange={onOpenChange}>Text</Collapsible>);
    await expect.element(getByRole('button')).toHaveAttribute('aria-expanded', 'true');
  });
});
