import type { HiddenObjectTarget } from '@tofygo/core';
import { HiddenObject } from '@tofygo/ui';
import { scenes } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';

/** Yer ve boy sahnenin sol üst köşesinden, 0 ile 1 arası ölçülür. */
const istanbul: HiddenObjectTarget[] = [
  { id: 'teapot', text: 'teapot', x: 0.045, y: 0.68, width: 0.065, height: 0.14 },
  { id: 'sun', text: 'sun', x: 0.585, y: 0.075, width: 0.112, height: 0.185 },
  { id: 'chair', text: 'chair', x: 0.22, y: 0.85, width: 0.075, height: 0.12 },
  { id: 'boat', text: 'boat', x: 0.31, y: 0.32, width: 0.47, height: 0.38 },
];
const london: HiddenObjectTarget[] = [
  { id: 'flowers', text: 'flowers', x: 0.5, y: 0.67, width: 0.125, height: 0.13 },
  { id: 'lamp', text: 'lamp', x: 0.66, y: 0.155, width: 0.075, height: 0.17 },
  { id: 'postbox', text: 'postbox', x: 0.325, y: 0.63, width: 0.075, height: 0.22 },
  { id: 'bus', text: 'bus', x: 0, y: 0.455, width: 0.245, height: 0.5 },
];

const meta = {
  id: 'hidden-object',
  title: 'Bileşenler/Oyun/HiddenObject',
  component: HiddenObject,
  args: { label: 'Find the objects', scene: 'istanbul', alt: 'A ferry by the sea. A tea stand.', objects: istanbul },
} satisfies Meta<typeof HiddenObject>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Uygulamanın kendi görseli. Oranı 16:9 olmalıdır. */
export const OwnPicture: Story = { args: { scene: undefined, source: scenes.london, alt: 'A street in the rain.', objects: london } };
export const OneObject: Story = { args: { objects: istanbul.slice(0, 1) } };
export const Overview: Story = { args: { scene: 'london', alt: 'A street in the rain.', objects: london } };
