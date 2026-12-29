import type { HiddenObjectTarget } from '@ds/core';
import { HiddenObject } from '@ds/ui';
import { drawnHere, hunt } from '../../media/hunt.ts';
import { scenes } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';

/** Yer ve boy sahnenin sol üst köşesinden, 0 ile 1 arası ölçülür. */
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
  args: { label: 'Find the objects', ...hunt },
} satisfies Meta<typeof HiddenObject>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Uygulamanın kendi görseli. Oranı 16:9 olmalıdır. */
export const OwnPicture: Story = { args: drawnHere ? { scene: undefined, source: scenes.london, alt: 'A street in the rain.', objects: london } : {} };
export const OneObject: Story = { args: { objects: hunt.objects.slice(0, 1) } };
export const Overview: Story = { args: drawnHere ? { scene: 'london', alt: 'A street in the rain.', objects: london } : {} };
