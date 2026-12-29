import { useState } from 'react';
import { ScreenTransition, type CityName, type StampMark } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import { Passport } from '../Passport/Passport.tsx';
import { Welcome, type WelcomeProps } from './Welcome.tsx';

const meta = {
  id: 'ekranlar-karsilama',
  title: 'Ekranlar/Karşılama',
  component: Welcome,
  args: { onDone: () => {} },
  parameters: { bleed: true, screen: 'Welcome' },
} satisfies Meta<typeof Welcome>;
export default meta;

const cities = [
  { id: 'istanbul', name: 'Istanbul' },
  { id: 'london', name: 'London' },
  { id: 'new-york', name: 'New York' },
  { id: 'tokyo', name: 'Tokyo' },
] as const;

/** Sözü tutar: “Open passport” gerçekten pasaportu açar. Çocuğun bastığı iz aynı yerdedir, sıradaki şehir bekler. */
function FirstDay(props: WelcomeProps) {
  const [first, setFirst] = useState<{ id: CityName; mark: StampMark }>();
  const stops = [...cities.filter(({ id }) => id === first?.id), ...cities.filter(({ id }) => id !== first?.id)];
  return (
    <ScreenTransition screenKey={first ? 'passport' : 'welcome'}>
      {first ? (
        <Passport
          stops={stops.map((stop, index) => (index === 0 ? { ...stop, stampedOn: '24 December', mark: first.mark } : stop))}
          current={stops[1]!.id}
          view="The next city on the way."
          skills={{}}
          next={{ skill: 'reading', title: 'Reading is first.', action: 'Start reading' }}
          days={['2026-12-24']}
          today="2026-12-24"
          totalDays={1}
          onStart={() => {}}
        />
      ) : (
        <Welcome
          onDone={(id, mark) => {
            props.onDone(id, mark);
            setFirst({ id, mark });
          }}
        />
      )}
    </ScreenTransition>
  );
}

export const Default: StoryObj<typeof meta> = { render: (args) => <FirstDay {...args} /> };
