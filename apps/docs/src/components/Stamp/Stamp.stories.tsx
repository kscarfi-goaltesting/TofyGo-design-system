import { useState } from 'react';
import { cityNames, type CityName } from '@ds/art';
import { stampSizes } from '@ds/core';
import { Button, Stack, Stamp, Surface } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'stamp',
  title: 'Bileşenler/Yolculuk/Stamp',
  component: Stamp,
  args: { city: 'istanbul', size: 'lg' },
  parameters: { center: true },
} satisfies Meta<typeof Stamp>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Markanın çizmediği yer: damganın içinde adı yazar. */
export const Undrawn: Story = {
  render: (args) => (
    <Stack direction="horizontal" gap="lg" align="center" justify="center" wrap>
      {['ankara', 'san-pedro-de-atacama'].map((city) => (
        <Stamp key={city} {...args} city={city as CityName} />
      ))}
    </Stack>
  ),
};
export const Empty: Story = { args: { city: 'tokyo', state: 'empty' } };
/** Damga basılır. Buton yeni bir şehirle yeniden gösterir. */
export const Pressing: Story = { render: () => <PressingDemo /> };

function PressingDemo() {
  const [turn, setTurn] = useState(0);
  const city = cityNames[turn % cityNames.length]!;
  return (
    <Surface tone="record" rounded>
      <Stack gap="lg" align="center">
        <Stamp key={city} city={city} size="xl" animated />
        <Button variant="secondary" onPress={() => setTurn(turn + 1)}>
          Next city
        </Button>
      </Stack>
    </Surface>
  );
}

/** Üç boy, sekiz şehir ve boş yer. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      <Surface tone="record" rounded>
        <Stack gap="lg" align="center">
          {stampSizes.map((size) => (
            <Stack key={size} direction="horizontal" gap="lg" align="center" justify="center" wrap>
              <Stamp city={size === 'xl' ? 'istanbul' : 'london'} size={size} />
              {size !== 'xl' && <Stamp city="tokyo" state="empty" size={size} />}
            </Stack>
          ))}
        </Stack>
      </Surface>
      <Stack direction="horizontal" gap="md" wrap>
        {cityNames.map((city) => (
          <Stamp key={city} city={city} />
        ))}
      </Stack>
    </Stack>
  ),
};
