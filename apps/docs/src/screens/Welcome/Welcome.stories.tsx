import { useState } from 'react';
import { ScreenTransition, type CityName } from '@ds/ui';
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

/** Sözü tutar: “Open passport” gerçekten pasaportu açar. İlk damga içindedir, sıradaki şehir bekler. */
function FirstDay(props: WelcomeProps) {
  const [first, setFirst] = useState<CityName>();
  const stops = [...cities.filter(({ id }) => id === first), ...cities.filter(({ id }) => id !== first)];
  return (
    <ScreenTransition screenKey={first ? 'passport' : 'welcome'}>
      {first ? (
        <Passport
          stops={stops.map((stop, index) => (index === 0 ? { ...stop, stampedOn: '24 December' } : stop))}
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
          onDone={(city) => {
            props.onDone(city);
            setFirst(city);
          }}
        />
      )}
    </ScreenTransition>
  );
}

export const Default: StoryObj<typeof meta> = { render: (args) => <FirstDay {...args} /> };
