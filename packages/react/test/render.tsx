import type { ReactNode } from 'react';
import axe from 'axe-core';
import { expect, vi } from 'vitest';
import { render as renderPlain } from 'vitest-browser-react';
import { TofyProvider, type TofyProviderProps } from '../src/index.ts';
import '@tofygo/art/fonts.css';
import '../src/styles.css';

/** Bileşeni sağlayıcının içinde çizer; istenen ses ve titreşimleri de toplar. */
export async function render(ui: ReactNode, provider: Omit<TofyProviderProps, 'children'> = {}) {
  const onSound = vi.fn();
  const onHaptic = vi.fn();
  const wrap = (children: ReactNode) => (
    <TofyProvider theme="light" contrast="normal" onSound={onSound} onHaptic={onHaptic} {...provider}>
      {children}
    </TofyProvider>
  );
  const screen = await renderPlain(wrap(ui));
  return { ...screen, onSound, onHaptic, update: (next: ReactNode) => screen.rerender(wrap(next)) };
}

/** WCAG 2.2 AA denetimi. Bir sorun varsa hangi öğede olduğunu yazar. */
export async function expectNoAxeProblems(container: Element) {
  await document.fonts.ready;
  const { violations } = await axe.run(container, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'], rules: { region: { enabled: false }, 'page-has-heading-one': { enabled: false } } });
  expect(violations.map((v) => `${v.id}: ${v.help} → ${v.nodes.map((n) => n.html.slice(0, 160)).join(' | ')}`)).toEqual([]);
}

/** Öğenin dokunma alanı: görünen kutu ve `::after` ile genişletilen alan. */
export function touchSize(element: Element) {
  const box = element.getBoundingClientRect();
  const after = getComputedStyle(element, '::after');
  const grows = after.content !== 'none' && after.position === 'absolute';
  return { width: grows ? Math.max(box.width, parseFloat(after.width)) : box.width, height: grows ? Math.max(box.height, parseFloat(after.height)) : box.height };
}
