import { useState } from 'react';
import { CityWindow, Stack, Text, type CityName } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'city-window',
  title: 'Bileşenler/Yolculuk/CityWindow',
  component: CityWindow,
  args: { city: 'london', label: 'Open London', size: 'xl', onEnter: () => {} },
} satisfies Meta<typeof CityWindow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Şehrin kendi parmağının içine girilir. Yeniden dokunmak hareketi bitirir. */
export const Entering: Story = { render: () => <EnteringDemo /> };

function EnteringDemo() {
  const [inside, setInside] = useState<CityName | null>(null);
  return (
    <Stack gap="md" align="center">
      <CityWindow city="istanbul" label="Open Istanbul" size="xl" onEnter={() => setInside('istanbul')} />
      <Text align="center">{inside ? 'You are in Istanbul.' : 'Touch the paw.'}</Text>
    </Stack>
  );
}

/** Dar kapta düz pati: şehirler seçilmeyecek kadar küçülmez. Parmaklar sabahtan akşama dört tondur, Tofy geçer. */
export const Narrow: Story = {
  render: () => <CityWindow city="tokyo" label="Open Tokyo" onEnter={() => {}} />,
};

/** İki boy ve başka saatlerin şehirleri. */
export const Overview: Story = {
  render: () => (
    <Stack direction="horizontal" gap="xl" align="center" wrap>
      <CityWindow city="new-york" label="Open New York" size="xl" onEnter={() => {}} />
      <CityWindow city="cairo" label="Open Cairo" size="lg" onEnter={() => {}} />
      <CityWindow city="rio" label="Open Rio de Janeiro" size="lg" onEnter={() => {}} />
    </Stack>
  ),
};
