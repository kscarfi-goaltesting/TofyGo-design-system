import { useState } from 'react';
import { Button, PageHeader, PassportPage, SafeAreaScreen, Stack, Text, type CityName } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const stamps = [
  { city: 'istanbul', stamped: true, note: '24 May' },
  { city: 'london', stamped: true, note: '2 June' },
  { city: 'new-york', stamped: true, note: '19 June' },
  { city: 'tokyo', stamped: false },
] as const;

const meta = {
  id: 'passport-page',
  title: 'Bileşenler/Yolculuk/PassportPage',
  component: PassportPage,
  args: { title: 'My passport', stamps },
} satisfies Meta<typeof PassportPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Çocuğun bastığı izler ve altında sayfanın tek işi. Yer, açı ve mürekkep her ekranda aynıdır. */
export const Pressed: Story = {
  args: {
    stamps: [
      { ...stamps[0], mark: { x: 0.2, y: 0.14, turn: -6, ink: 1 } },
      { ...stamps[1], mark: { x: 0.84, y: 0.36, turn: 5, ink: 0.2 } },
      { ...stamps[2], mark: { x: 0.32, y: 0.7, turn: 3, ink: 0.7 } },
      stamps[3],
    ],
    children: <Button fullWidth>Go to Tokyo</Button>,
  },
};

/** Yeni damga sayfanın üstünde basılır, sayfa onunla 2 px iner. */
export const NewStamp: Story = { render: () => <NewStampDemo /> };

function NewStampDemo() {
  const [done, setDone] = useState(false);
  return (
    <Stack gap="lg" align="stretch">
      <PassportPage title="My passport" stamps={stamps.map((stamp) => (stamp.city === 'tokyo' ? { ...stamp, stamped: done } : stamp))} newStamp={done ? 'tokyo' : undefined} />
      <Button onPress={() => setDone(!done)}>{done ? 'Start again' : 'Finish Tokyo'}</Button>
    </Stack>
  );
}

/** Kâğıt ekranın içinde sayfa kart değildir: yazılar ekranın başlığıyla aynı yerden başlar. */
export const OnPaper: Story = {
  parameters: { bleed: true },
  render: () => (
    <SafeAreaScreen tone="record" width="wide" scroll>
      <PageHeader title="My passport" />
      <PassportPage title="First trip" stamps={stamps} />
    </SafeAreaScreen>
  ),
};

/** Basılan damga butondur: şehrin sayfasına götürür. */
export const Pressable: Story = { render: () => <PressableDemo /> };

function PressableDemo() {
  const [open, setOpen] = useState<CityName | null>(null);
  return (
    <Stack gap="md" align="stretch">
      <PassportPage title="My passport" stamps={stamps} onPressStamp={setOpen} />
      <Text>{open ? `Opened: ${open}` : 'Touch a stamp.'}</Text>
    </Stack>
  );
}

/** Damgası olan, büyük damgalı ve daha boş sayfa. */
export const Overview: Story = {
  render: () => (
    <Stack gap="xl" align="stretch">
      <PassportPage
        title="My passport"
        stamps={[
          { city: 'istanbul', stamped: true, note: '24 May' },
          { city: 'london', stamped: true, note: '2 June' },
          { city: 'new-york', stamped: true, note: '19 June' },
          { city: 'cairo', stamped: true, note: '6 July' },
          { city: 'tokyo', stamped: false },
          { city: 'lisbon', stamped: false },
        ]}
      />
      <PassportPage title="My first trip" size="md" stamps={stamps.slice(0, 3)} />
      <PassportPage title="New passport" stamps={[{ city: 'london', stamped: false }, { city: 'rio', stamped: false }]} />
    </Stack>
  ),
};
