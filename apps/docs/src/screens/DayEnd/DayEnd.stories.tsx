import type { Meta, StoryObj } from '../../story.ts';
import { DayEnd } from './DayEnd.tsx';

const meta = {
  id: 'ekranlar-gun-sonu',
  title: 'Ekranlar/Gün sonu',
  component: DayEnd,
  args: {
    city: { id: 'tokyo', name: 'Tokyo' },
    summary: 'You listened, and you spoke.',
    skills: { reading: true, listening: true, speaking: true },
    ink: 12,
    days: ['2026-12-19', '2026-12-20', '2026-12-22', '2026-12-23', '2026-12-24'],
    today: '2026-12-24',
    totalDays: 24,
    onClose: () => {},
  },
  parameters: { bleed: true, screen: 'DayEnd' },
} satisfies Meta<typeof DayEnd>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
/** Şehrin damgası o gün basıldı: izin yerinde damga durur, gece onun ortasından büyür. */
export const Stamped: StoryObj<typeof meta> = { args: { stamped: true } };
