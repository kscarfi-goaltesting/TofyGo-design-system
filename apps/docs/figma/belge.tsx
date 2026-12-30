// Belge sayfasındaki örnekler: numaralı parça çizimi ve doğru ile yanlış çiftleri. Storybook'un çizdiği hikâye ve örnek dosyalarıdır.
import type { ComponentType, ReactNode } from 'react';
import { composeStory } from '@storybook/react-vite';
import type { ComponentDoc, RuleExamples } from '../src/doc.ts';
import type { FigmaSpec } from './spec.ts';

const docs = import.meta.glob<ComponentDoc>('../src/components/*/*.doc.ts', { import: 'default' });
const rules = import.meta.glob<RuleExamples>(['../src/components/*/*.rules.tsx', '!../src/components/*/*.native.rules.tsx'], { import: 'default' });
const stories = import.meta.glob<Record<string, { parameters?: Record<string, unknown> }>>(['../src/components/*/*.stories.tsx', '!../src/components/*/*.native.stories.tsx']);

/** Doğru ile yanlış yan yana duran sahnenin ve bütün enini alan sahnenin genişliği. Figma'daki şablonla aynıdır (`scripts/figma/belge.ts`). */
export const stageWidth = 484;
export const wideStage = 1008;

export async function docSpec(name: string): Promise<{ spec: FigmaSpec; parts: string[]; rules: string[] }> {
  const at = (file: string) => `../src/components/${name}/${name}${file}`;
  const doc = await docs[at('.doc.ts')]!();
  const examples = (await rules[at('.rules.tsx')]?.()) ?? {};
  const module = await (stories[at('.stories.tsx')] ?? stories[at('.web.stories.tsx')])?.();
  const draws: Record<string, { width: number; draw: () => ReactNode }> = {};
  const small = Boolean(module?.default?.parameters?.center);
  const place = (node: ReactNode, fluid: boolean) => <div style={{ display: 'flex', justifyContent: 'center', inlineSize: '100%' }}>{fluid ? <div style={{ flex: 1, minInlineSize: 0 }}>{node}</div> : node}</div>;
  if (module) {
    const [first] = Object.keys(module).filter((key) => key !== 'default');
    const story = module[doc.anatomy.story ?? first!]!;
    const View = composeStory(story as never, module.default as never) as unknown as ComponentType<Record<string, unknown>>;
    draws.anatomi = { width: doc.anatomy.width ?? (small ? stageWidth : 560), draw: () => place(<View {...doc.anatomy.args} />, !small) };
  }
  // "Bir arada": uzun yazıların ve seçeneklerin yan yana durduğu hikâye.
  if (module?.Overview) {
    const Overview = composeStory(module.Overview as never, module.default as never) as unknown as ComponentType;
    draws.genel = { width: wideStage, draw: () => place(<Overview />, true) };
  }
  for (const { id, wide } of doc.rules)
    for (const side of ['do', 'dont'] as const) if (examples[id]) draws[`${id}.${side}`] = { width: wide ? wideStage : stageWidth, draw: () => place(examples[id]![side], !small) };
  return {
    rules: doc.rules.map(({ id }) => id),
    parts: doc.anatomy.parts.map(({ selector }) => selector),
    spec: { axes: { ornek: Object.keys(draws) }, width: ({ ornek }) => draws[String(ornek)]!.width, draw: ({ ornek }) => draws[String(ornek)]!.draw() },
  };
}
