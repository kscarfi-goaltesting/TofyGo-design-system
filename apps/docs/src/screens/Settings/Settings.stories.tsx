import type { Meta, StoryObj } from '../../story.ts';
import { Settings } from './Settings.tsx';

const meta = {
  id: 'ekranlar-ayarlar',
  title: 'Ekranlar/Ayarlar',
  component: Settings,
  args: {
    name: 'Deniz',
    onDelete: () => new Promise<void>((done) => setTimeout(done, 600)),
    onBack: () => {},
  },
  parameters: { bleed: true, audience: 'adult', screen: 'Settings' },
} satisfies Meta<typeof Settings>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
