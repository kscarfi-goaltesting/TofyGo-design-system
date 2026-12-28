import type { Meta, StoryObj } from '../../story.ts';
import { Settings } from './Settings.tsx';

const meta = {
  id: 'ekranlar-ayarlar',
  title: 'Ekranlar/Ayarlar',
  component: Settings,
  args: {
    name: 'Deniz',
    map: { stamps: 3, words: 48, reports: 6 },
    onDelete: () => new Promise<void>((done) => setTimeout(done, 600)),
    onBack: () => {},
  },
  parameters: { bleed: true, audience: 'adult', screen: 'Settings' },
} satisfies Meta<typeof Settings>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
/** Yeni çocuk: haritada silinecek bir şey yoktur, silme butonu da çizilmez. */
export const EmptyMap: StoryObj<typeof meta> = { args: { map: { stamps: 0, words: 0, reports: 0 } } };
