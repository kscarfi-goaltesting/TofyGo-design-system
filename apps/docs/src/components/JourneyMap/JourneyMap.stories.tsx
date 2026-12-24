import { useState } from 'react';
import { Button, JourneyMap, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const stops = [
  { id: 'istanbul', name: 'Istanbul', city: 'istanbul' },
  { id: 'london', name: 'London', city: 'london' },
  { id: 'tokyo', name: 'Tokyo', city: 'tokyo' },
  { id: 'cairo', name: 'Cairo', city: 'cairo' },
] as const;
const all = [...stops, { id: 'lisbon', name: 'Lisbon', city: 'lisbon' }, { id: 'rio', name: 'Rio', city: 'rio' }, { id: 'seoul', name: 'Seoul', city: 'seoul' }, { id: 'new-york', name: 'New York', city: 'new-york' }] as const;

const meta = {
  id: 'journey-map',
  title: 'Bileşenler/Yolculuk/JourneyMap',
  component: JourneyMap,
  args: { label: 'Your journey', stops, current: 'london' },
} satisfies Meta<typeof JourneyMap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Tofy sıradaki şehre yürür, yalnızca yeni yol çizilir. */
export const Walking: Story = { render: () => <WalkingDemo /> };

function WalkingDemo() {
  const [at, setAt] = useState(0);
  const last = at === stops.length - 1;
  return (
    <Stack gap="lg" align="stretch">
      <Button onPress={() => setAt(last ? 0 : at + 1)}>{last ? 'Back to Istanbul' : 'Next city'}</Button>
      <JourneyMap label="Your journey" stops={stops} current={stops[at]!.id} />
    </Stack>
  );
}

/** Gezilen şehre dokununca Tofy oraya döner. Sonraki şehirler gezilmiş kalır. */
export const GoingBack: Story = { render: () => <GoingBackDemo /> };

function GoingBackDemo() {
  const [current, setCurrent] = useState<string>('tokyo');
  return <JourneyMap label="Your journey" stops={stops} current={current} reached="tokyo" onPressStop={setCurrent} />;
}

/** Sekiz şehir: geniş kapta iki sıra. Sıra bitince yol dışarıdan döner. */
export const LongRoad: Story = { args: { stops: all, current: 'rio' } };

/** Yolun başı ve eski bir şehre dönüş. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      <JourneyMap label="Your journey" stops={[...stops.slice(0, 2), { id: 'van', name: 'Van' }]} current="istanbul" />
      <JourneyMap label="Your journey, back in London" stops={stops} current="london" reached="tokyo" onPressStop={() => {}} />
    </Stack>
  ),
};
