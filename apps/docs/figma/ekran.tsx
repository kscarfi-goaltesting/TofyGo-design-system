// Örnek ekranlar: Storybook'un hikâyesi, kendi cihazının boyunda. Figma'da gerçek bileşen kopyalarından kurulur.
import type { ComponentType, ReactNode } from 'react';
import { composeStory } from '@storybook/react-vite';
import { devices } from '../src/doc/screen.tsx';
import type { ScreenDoc } from '../src/doc.ts';
import type { FigmaSpec } from './spec.ts';

// Ekran sayfanın köşesinden başlar: yapışık alt çubuk gerçek yerinde ölçülür, geniş içerik ekranı büyütmez.
const style = document.createElement('style');
style.textContent = 'body { padding: 0 !important; } [data-case] { margin: 0 !important; grid-template-columns: minmax(0, 1fr) !important; }';

const docs = import.meta.glob<ScreenDoc>('../src/screens/*/*.doc.ts', { import: 'default' });
const stories = import.meta.glob<Record<string, { parameters?: Record<string, unknown> }>>(['../src/screens/*/*.stories.tsx', '!../src/screens/*/*.native.stories.tsx']);

export async function screenSpec(name: string, story: string): Promise<{ spec: FigmaSpec; parts: string[]; rules: string[] }> {
  document.head.append(style);
  const doc = await docs[`../src/screens/${name}/${name}.doc.ts`]!();
  const module = await stories[`../src/screens/${name}/${name}.stories.tsx`]!();
  const View = composeStory(module[story] as never, module.default as never) as unknown as ComponentType;
  const { width, height } = devices[doc.device];
  return { parts: [], rules: [], spec: { axes: { ekran: [story] }, width, height: () => height, draw: (): ReactNode => <View /> } };
}
