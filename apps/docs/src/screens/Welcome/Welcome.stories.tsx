import { useState } from 'react';
import type { Meta, StoryObj } from '../../story.ts';
import { Welcome, type WelcomeProps } from './Welcome.tsx';

const meta = {
  id: 'ekranlar-karsilama',
  title: 'Ekranlar/Karşılama',
  component: Welcome,
  args: { onDone: () => {} },
  parameters: { bleed: true, screen: 'Welcome' },
} satisfies Meta<typeof Welcome>;
export default meta;

/** Son adımda ekran baştan başlar: gerçek uygulamada pasaport açılır. */
function Loop(props: WelcomeProps) {
  const [round, setRound] = useState(0);
  return (
    <Welcome
      key={round}
      onDone={(city) => {
        props.onDone(city);
        setRound(round + 1);
      }}
    />
  );
}

export const Default: StoryObj<typeof meta> = { render: (args) => <Loop {...args} /> };
