import { userEvent } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { SkipLink } from './SkipLink.tsx';

const page = (
  <>
    <SkipLink href="#main" />
    <nav aria-label="Main">
      <Button>Menu</Button>
    </nav>
    <main id="main">
      <Button>First thing</Button>
    </main>
  </>
);

describe('SkipLink', () => {
  it('ilk Tab’da görünür, öncesinde ekranın dışındadır', async () => {
    const { getByRole, container } = await render(page);
    const link = getByRole('link', { name: 'Skip to content' });
    expect(link.element().getBoundingClientRect().bottom).toBeLessThanOrEqual(0);
    await userEvent.tab();
    await expect.element(link).toHaveFocus();
    await expect.poll(() => link.element().getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    await expect.poll(() => getComputedStyle(link.element()).opacity).toBe('1');
    await expectNoAxeProblems(container);
  });

  it('odağı içeriğe taşır: sonraki Tab menüyü atlar', async () => {
    const { getByRole } = await render(page);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect.element(getByRole('main')).toHaveFocus();
    expect(location.hash).toBe('');
    await userEvent.tab();
    await expect.element(getByRole('button', { name: 'First thing' })).toHaveFocus();
  });

  it('yazısı dile göre gelir, istenirse değişir', async () => {
    const { getByRole, update } = await render(<SkipLink href="#main" />, { locale: 'tr' });
    await expect.element(getByRole('link', { name: 'İçeriğe geç' })).toBeInTheDocument();
    await update(<SkipLink href="#main">Skip to the report</SkipLink>);
    await expect.element(getByRole('link', { name: 'Skip to the report' })).toBeInTheDocument();
  });
});
