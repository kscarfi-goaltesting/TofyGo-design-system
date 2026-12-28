import { renderToString } from 'react-dom/server';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetWarnings } from '@ds/core';
import { expectNoAxeProblems, render, touchGap, touchSize } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Footer } from './Footer.tsx';

const groups = [
  { title: 'For parents', links: [{ label: 'Privacy notice', href: '#privacy' }, { label: 'Help', href: '#help' }] },
  { title: 'For schools', links: [{ label: 'Class reports', href: '#reports' }, { label: 'Word lists', href: '#words' }] },
  { title: 'About us', links: [{ label: 'Source code', href: 'https://example.com/code' }] },
];
const adult = { audience: 'adult' } as const;
const box = (container: Element, selector: string) => container.querySelector(selector)!.getBoundingClientRect();
const meets = (a: DOMRect, b: DOMRect) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

describe('Footer', () => {
  afterEach(() => page.viewport(414, 896));

  it('sayfanın sonudur: her öbek adıyla bir gezinme bölgesi, içinde başlık ve liste', async () => {
    const { container, getByRole } = await render(<Footer logo groups={groups} legal="© 2026" />, adult);
    await expect.element(getByRole('contentinfo')).toBeVisible();
    for (const { title, links } of groups) {
      const nav = getByRole('navigation', { name: title });
      await expect.element(nav.getByRole('heading', { level: 2, name: title })).toBeVisible();
      expect(nav.getByRole('listitem').elements()).toHaveLength(links.length);
    }
    // Dış bağlantı yeni sekmede açılır ve bunu söyler.
    await expect.element(getByRole('link', { name: 'Source code (opens in a new tab)' })).toHaveAttribute('target', '_blank');
    await expectNoAxeProblems(container);
  });

  it('uygulama içi bağlantı sayfayı yenilemez', async () => {
    const onPress = vi.fn();
    const { getByRole } = await render(<Footer groups={[{ title: 'Legal', links: [{ label: 'Terms', href: '/terms', onPress }] }]} />, adult);
    await userEvent.click(getByRole('link', { name: 'Terms' }));
    expect(onPress).toHaveBeenCalledOnce();
    expect(location.pathname).not.toBe('/terms');
  });

  it('dar kapta öbekler alt alta, orta kapta iki sütun, geniş kapta logonun yanındadır', async () => {
    const { container } = await render(<Footer logo groups={groups} legal="© 2026" />, adult);
    const places = () => [...container.querySelectorAll('nav')].map((nav) => nav.getBoundingClientRect());
    await page.viewport(390, 900);
    expect(new Set(places().map(({ left }) => left)).size).toBe(1);
    await page.viewport(640, 900);
    expect(new Set(places().map(({ left }) => left)).size).toBe(2);
    await page.viewport(1280, 900);
    expect(new Set(places().map(({ top }) => top)).size).toBe(1);
    expect(places()[0]!.left).toBeGreaterThan(box(container, '.ds-logo').right);
  });

  it('bağlantıların dokunma alanı 48 pikseldir, aralarında 8 piksel vardır; 320 pikselde sayfa taşmaz', async () => {
    await page.viewport(320, 900);
    const { container } = await render(<Footer logo groups={groups} legal="© 2026" />, adult);
    const links = [...container.querySelectorAll('nav:first-of-type a')];
    for (const link of links) expect(touchSize(link).height).toBeGreaterThanOrEqual(48);
    expect(touchGap(links)).toBeGreaterThanOrEqual(8);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  it('seçim hak satırının sağındadır; sığmayınca üst satıra çıkar ve sütunların hizasında başlar', async () => {
    const children = <div style={{ width: 560, height: 48 }} />;
    const { container } = await render(<Footer logo groups={groups} legal="© 2026. Version 1.4">{children}</Footer>, adult);
    await page.viewport(1280, 900);
    const [extra, legal, nav] = ['.ds-footer__extra', '.ds-footer__legal', 'nav'].map((selector) => () => box(container, selector));
    expect(legal!().left).toBeCloseTo(nav!().left, 0);
    expect(extra!().left).toBeGreaterThanOrEqual(legal!().right);
    expect(extra!().top).toBeLessThan(legal!().bottom);
    await page.viewport(1024, 900);
    expect(extra!().left).toBeCloseTo(nav!().left, 0);
    expect(extra!().bottom).toBeLessThanOrEqual(legal!().top);
  });

  it('hiçbir genişlikte yazı izin üstüne binmez', async () => {
    const legal = '© 2026. Version 1.4. All of the words on this page are examples.';
    const children = <Button size="md">Language</Button>;
    for (const props of [{ groups, legal, children }, { groups: [], legal }, { groups: groups.slice(2), legal }, { groups: groups.slice(0, 2) }]) {
      const { container, unmount } = await render(<Footer logo {...props} />, adult);
      for (const width of [320, 390, 640, 840, 1280, 1920]) {
        await page.viewport(width, 900);
        const print = [...container.querySelectorAll('.ds-emblem :is(path, ellipse)')].map((shape) => shape.getBoundingClientRect());
        for (const text of container.querySelectorAll('.ds-logo, a, button, .ds-footer__legal')) expect(print.some((shape) => meets(shape, text.getBoundingClientRect())), `${width} px, ${text.textContent}`).toBe(false);
      }
      await unmount();
    }
  });

  it('verilmeyen parça yer tutmaz; sunucuda da çizilir', async () => {
    const { container } = await render(<Footer legal="Version 1.4" testID="end" />, adult);
    expect(container.querySelector('nav, .ds-logo')).toBeNull();
    expect(container.querySelector('[data-testid="end"]')!.textContent).toBe('Version 1.4');
    expect(renderToString(<Footer groups={groups} />)).toContain('aria-label="For schools"');
  });

  it('çocuk ekranında uyarır', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<Footer legal="Version 1.4" />, { audience: 'child' });
    expect(warn.mock.calls.flat().join(' ')).toContain('Footer yetişkin içindir');
    warn.mockRestore();
  });
});
