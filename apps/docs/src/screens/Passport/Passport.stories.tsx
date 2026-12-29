import { useState } from 'react';
import type { Meta, StoryObj } from '../../story.ts';
import { Passport } from './Passport.tsx';

const meta = {
  id: 'ekranlar-pasaport',
  title: 'Ekranlar/Pasaport',
  component: Passport,
  args: {
    stops: [
      { id: 'istanbul', name: 'Istanbul', stampedOn: '24 May', mark: { x: 0.2, y: 0.14, turn: -6, ink: 1 } },
      { id: 'london', name: 'London', stampedOn: '2 June', mark: { x: 0.84, y: 0.36, turn: 5, ink: 0.2 } },
      { id: 'new-york', name: 'New York', stampedOn: '19 December' },
      { id: 'tokyo', name: 'Tokyo' },
      { id: 'seoul', name: 'Seoul' },
      { id: 'cairo', name: 'Cairo' },
    ],
    current: 'tokyo',
    view: 'A small shop at night. Yellow light in every window.',
    newStamp: 'new-york',
    skills: { reading: true, listening: true, speaking: true },
    next: { skill: 'writing', title: 'Writing is next.', action: 'Start writing' },
    days: ['2026-12-19', '2026-12-20', '2026-12-22', '2026-12-23'],
    today: '2026-12-24',
    totalDays: 23,
    onStart: () => {},
  },
  parameters: { bleed: true, screen: 'Passport' },
} satisfies Meta<typeof Passport>;
export default meta;

export const Default: StoryObj<typeof meta> = {};

/** Yeni damga yokken pasaport: çocuğun bastığı izler yerindedir, sıradaki şehir bekler. */
export const Stamped: StoryObj<typeof meta> = {
  args: { newStamp: undefined, stops: meta.args.stops.map((stop) => (stop.id === 'new-york' ? { ...stop, mark: { x: 0.12, y: 0.84, turn: 4, ink: 0.7 } } : stop)) },
};

/** İnternet var ama pasaport açılmadı. “Try again” butonuna basın: buton bekler, sonra sayfa açılır. */
export const NotLoaded: StoryObj<typeof meta> = {
  render: function Render(args) {
    const [state, setState] = useState<'missing' | 'trying' | 'open'>('missing');
    const onRetry = () => {
      setState('trying');
      setTimeout(() => setState('open'), 2500);
    };
    return <Passport {...args} missing={state === 'open' ? undefined : { onRetry, retrying: state === 'trying' }} />;
  },
};
