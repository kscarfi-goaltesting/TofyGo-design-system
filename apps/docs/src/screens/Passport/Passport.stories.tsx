import type { Meta, StoryObj } from '../../story.ts';
import { Passport } from './Passport.tsx';

const meta = {
  id: 'ekranlar-pasaport',
  title: 'Ekranlar/Pasaport',
  component: Passport,
  args: {
    stops: [
      { id: 'istanbul', name: 'Istanbul' },
      { id: 'london', name: 'London' },
      { id: 'new-york', name: 'New York' },
      { id: 'tokyo', name: 'Tokyo' },
      { id: 'seoul', name: 'Seoul' },
      { id: 'cairo', name: 'Cairo' },
    ],
    current: 'tokyo',
    skills: { reading: true, listening: true, speaking: true },
    next: { title: 'Writing is next.', action: 'Start writing' },
    days: ['2026-12-19', '2026-12-20', '2026-12-22', '2026-12-23'],
    today: '2026-12-24',
    totalDays: 23,
    onStart: () => {},
  },
  parameters: { bleed: true, screen: 'Passport' },
} satisfies Meta<typeof Passport>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
