import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ChartIcon, ClassIcon, PrinterIcon } from '@ds/icons';
import { expectNoAxeProblems, render, touchGap } from '../../test/render.tsx';
import { Logo } from '../Logo/Logo.tsx';
import { SideNavigation } from './SideNavigation.tsx';

const items = [
  { id: 'class', label: 'Class 4B', icon: ClassIcon },
  { id: 'reports', label: 'Reports', icon: ChartIcon, notice: 'New report' },
  { id: 'print', label: 'To print', icon: PrinterIcon },
];

describe('SideNavigation', () => {
  beforeEach(() => page.viewport(1024, 768));
  afterEach(async () => {
    await userEvent.unhover(document.body);
    await page.viewport(414, 896);
  });

  it('adı olan bir menüdür; seçince haber verir', async () => {
    const onChange = vi.fn();
    const { getByRole, container } = await render(<SideNavigation items={items} value="class" onChange={onChange} header={<Logo size="sm" />} footer="24 children" />, { audience: 'adult' });
    await expect.element(getByRole('navigation', { name: 'Main' })).toBeVisible();
    await expect.element(getByRole('button', { name: 'Class 4B' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(getByRole('button', { name: 'Reports (New report)' }));
    expect(onChange.mock.calls).toEqual([['reports']]);
    expect(getByRole('button', { name: 'Make the menu narrow' }).elements()).toHaveLength(0);
    await expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);
    await expectNoAxeProblems(container);
  });

  it('daralınca kelimeler gizlenir ama okunur, ikonlar ve odak yerinde kalır', async () => {
    const onCollapsedChange = vi.fn();
    const { getByRole, getByText, container } = await render(<SideNavigation items={items} value="class" footer={<p>24 children</p>} onCollapsedChange={onCollapsedChange} />);
    const icons = () => [...container.querySelectorAll('.ds-icon')].map((icon) => icon.getBoundingClientRect().x);
    const before = icons();
    const wide = container.querySelector('nav')!.getBoundingClientRect().width;
    await userEvent.click(getByRole('button', { name: 'Make the menu narrow' }));
    expect(onCollapsedChange.mock.calls).toEqual([[true]]);
    await expect.element(getByRole('button', { name: 'Make the menu wide' })).toHaveFocus();
    await expect.element(getByRole('button', { name: 'Reports (New report)' })).toBeVisible();
    expect(getByText('24 children').elements()).toHaveLength(0);
    expect(icons()).toEqual(before);
    expect(container.querySelector('nav')!.getBoundingClientRect().width).toBeLessThan(wide / 2);
    await userEvent.keyboard('{Enter}');
    await expect.element(getByText('24 children')).toBeVisible();
  });

  it('logo, ikonlar ve alt bölüm tek çizgide başlar', async () => {
    for (const size of ['md', 'lg'] as const) {
      const { container, getByText, unmount } = await render(<SideNavigation size={size} items={items} value="class" header={<Logo size="sm" />} footer={<p style={{ margin: 0 }}>24 children</p>} onCollapsedChange={() => {}} />);
      const line = container.querySelector('.ds-icon')!.getBoundingClientRect().x;
      expect(container.querySelector('.ds-logo')!.getBoundingClientRect().x, size).toBeCloseTo(line, 0);
      expect(getByText('24 children').element().getBoundingClientRect().x, size).toBeCloseTo(line, 0);
      await unmount();
    }
  });

  it('uzun sayfa kayınca yerinde kalır, zemini satırın sonuna kadar iner', async () => {
    const { getByRole, container } = await render(
      <div style={{ display: 'flex' }}>
        <SideNavigation items={items} value="class" footer="24 children" />
        <div style={{ height: 3000 }} />
      </div>,
    );
    const menu = getByRole('navigation', { name: 'Main' }).element();
    expect(menu.getBoundingClientRect().height).toBe(3000);
    window.scrollTo(0, 1200);
    await expect.poll(() => Math.round(getByRole('button', { name: 'Class 4B' }).element().getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
    expect(getByRole('button', { name: 'Class 4B' }).element().getBoundingClientRect().top).toBeLessThan(100);
    // Alt parça ekranın altında durur, satırın sonunda değil.
    const inside = container.querySelector('.ds-side-navigation__inside')!.getBoundingClientRect();
    expect(Math.round(inside.bottom)).toBe(window.innerHeight);
    window.scrollTo(0, 0);
  });

  it('dar menüde ad, üzerine gelince ve klavye odağında açılır; iki kez okunmaz', async () => {
    const { getByRole } = await render(<SideNavigation items={items} value="class" defaultCollapsed />);
    const button = getByRole('button', { name: 'To print' });
    await expect.element(button).not.toHaveAccessibleDescription();
    await userEvent.hover(button);
    await expect.element(page.getByRole('tooltip')).toHaveTextContent('To print');
    await userEvent.unhover(button);
    await userEvent.keyboard('{Tab}');
    await expect.element(page.getByRole('tooltip')).toHaveTextContent('Class 4B');
  });

  it('daralma dışarıdan yönetilirse uygulama kabul etmeden değişmez', async () => {
    const onCollapsedChange = vi.fn();
    const { getByRole } = await render(<SideNavigation items={items} value="class" collapsed={false} onCollapsedChange={onCollapsedChange} />);
    await userEvent.click(getByRole('button', { name: 'Make the menu narrow' }));
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    await expect.element(getByRole('button', { name: 'Make the menu narrow' })).toBeVisible();
  });

  it('dokunma alanları arasında en az 8 piksel kalır', async () => {
    const { container } = await render(<SideNavigation items={items} value="class" onCollapsedChange={() => {}} />, { audience: 'adult' });
    expect(touchGap([...container.querySelectorAll('button')])).toBeGreaterThanOrEqual(8);
  });

  it('daralınca logo kendiliğinden uygulama simgesine geçer, yeri değişmez', async () => {
    const { getByRole, container } = await render(<SideNavigation items={items} value="class" onCollapsedChange={() => {}} header={<Logo size="sm" />} />, { audience: 'adult' });
    const list = () => container.querySelector('ul')!.getBoundingClientRect().top;
    const before = list();
    expect(container.querySelector('.ds-logo__word')).not.toBeNull();
    await userEvent.click(getByRole('button', { name: 'Make the menu narrow' }));
    await expect.poll(() => container.querySelector('.ds-logo__icon')).not.toBeNull();
    expect(container.querySelector('.ds-logo__word')).toBeNull();
    expect(list()).toBe(before);
  });
});
