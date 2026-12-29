import { useState } from 'react';
import { Button, PageHeader, PassportPage, SafeAreaScreen, StampPress, type StampMark } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const stamps = [
  { city: 'istanbul', stamped: true, note: '24 May', mark: { x: 0.2, y: 0.14, turn: -6, ink: 1 } },
  { city: 'london', stamped: true, note: '2 June', mark: { x: 0.84, y: 0.36, turn: 5, ink: 0.2 } },
  { city: 'new-york', stamped: true, note: '19 June' },
  { city: 'tokyo', stamped: false },
] as const;
const mark: StampMark = { x: 0.32, y: 0.7, turn: 3, ink: 0.7 };

const meta = {
  id: 'stamp-press',
  title: 'Bileşenler/Yolculuk/StampPress',
  component: StampPress,
  args: { city: 'new-york', stamps, children: <Button fullWidth>Go to Tokyo</Button> },
} satisfies Meta<typeof StampPress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Basılmış sayfa: iz verildiği yerde durur, buton sıradaki işe döner. */
export const Pressed: Story = { args: { value: mark } };

/** Bir sütunda ya da sırada yer kalmadıysa damga yanındaki boş yere oturur. */
export const LastPlace: Story = {
  args: {
    city: 'cairo',
    stamps: [
      { city: 'istanbul', stamped: true, note: '24 May', mark: { x: 0.2, y: 0.14, turn: -6, ink: 1 } },
      { city: 'london', stamped: true, note: '2 June', mark: { x: 0.84, y: 0.9, turn: 5, ink: 0.2 } },
      { city: 'new-york', stamped: true, note: '19 June', mark: { x: 0.1, y: 0.6, turn: 3, ink: 0.7 } },
      { city: 'cairo', stamped: true, note: '6 July' },
    ],
  },
};

/** Ekranda: çocuk basar, uygulama izi saklar. Pasaport sonra aynı izi gösterir. */
export const Saved: Story = { parameters: { bleed: true }, render: () => <SavedDemo /> };

function SavedDemo() {
  const [print, setPrint] = useState<StampMark>();
  const [isLater, setLater] = useState(false);
  return (
    <SafeAreaScreen tone="record" width="wide" scroll>
      <PageHeader title="My passport" />
      {isLater ? (
        <PassportPage title="First trip" stamps={stamps.map((stamp) => (stamp.city === 'new-york' ? { ...stamp, mark: print } : stamp))}>
          <Button
            fullWidth
            onPress={() => {
              setPrint(undefined);
              setLater(false);
            }}
          >
            Start again
          </Button>
        </PassportPage>
      ) : (
        <StampPress city="new-york" stamps={stamps} value={print} onStamp={setPrint}>
          <Button fullWidth onPress={() => setLater(true)}>
            Come back later
          </Button>
        </StampPress>
      )}
    </SafeAreaScreen>
  );
}

/** Basmadan önce ve sonra. */
export const Overview: Story = {
  parameters: { bleed: true },
  render: (args) => (
    <SafeAreaScreen tone="record" width="wide" scroll>
      <StampPress {...args} />
      <StampPress {...args} value={mark} />
    </SafeAreaScreen>
  ),
};
