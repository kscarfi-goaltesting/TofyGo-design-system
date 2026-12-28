import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Collapsible } from './Collapsible.tsx';

/** Playwright WebKit'te `hidden="until-found"` ile saklanan içeriği görünür sayar; sonuç stilden okunur. */
const isHidden = (element: Element) => {
  const panel = element.closest('[hidden]');
  const style = panel && getComputedStyle(panel);
  return !!style && (style.display === 'none' || style.contentVisibility === 'hidden');
};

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
    expect(isHidden(getByText('suitcase, ticket, map').element())).toBe(true);
    expect(touchSize(button.element()).height).toBeGreaterThanOrEqual(48);
    await userEvent.click(button);
    await expect.element(getByRole('button', { name: 'Hide the words' })).toHaveAttribute('aria-expanded', 'true');
    await expect.element(getByText('suitcase, ticket, map')).toBeVisible();
    expect(isHidden(getByText('suitcase, ticket, map').element())).toBe(false);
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

  it('uzun kelime dar yerde ortadan bölünmez, yazı küçülür', async () => {
    const { container } = await render(
      <div style={{ containerType: 'inline-size', width: 170 }}>
        <Collapsible label="Öğretmenlerinizin notları">Not</Collapsible>
      </div>,
    );
    await document.fonts.ready;
    const words = container.querySelector('.ds-collapsible__label .ds-whole')!.firstChild!;
    const range = document.createRange();
    range.selectNodeContents(words);
    range.setEnd(words, 'Öğretmenlerinizin'.length);
    expect(range.getClientRects()).toHaveLength(1);
    expect(Number.parseFloat(getComputedStyle(words.parentElement!).fontSize)).toBeGreaterThanOrEqual(15);
  });

  it('içteki kapalı bölümde aranan söz bulununca açık duran dıştaki bölüm kapanmaz', async () => {
    const { getByRole, getByText } = await render(
      <Collapsible label="Outside" defaultOpen>
        <Collapsible label="Inside">A long way home</Collapsible>
      </Collapsible>,
    );
    getByText('A long way home').element().closest('[hidden]')!.dispatchEvent(new Event('beforematch', { bubbles: true }));
    await expect.element(getByRole('button', { name: 'Inside' })).toHaveAttribute('aria-expanded', 'true');
    await expect.element(getByRole('button', { name: 'Outside' })).toHaveAttribute('aria-expanded', 'true');
  });
});
