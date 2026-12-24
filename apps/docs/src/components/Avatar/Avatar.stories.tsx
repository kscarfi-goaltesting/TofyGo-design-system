import { avatarInks, avatarSizes } from '@tofygo/core';
import { firstCities } from '@tofygo/art';
import { BackpackIcon, CameraIcon, CompassIcon, SuitcaseIcon } from '@tofygo/icons';
import { Avatar, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'avatar',
  title: 'Bileşenler/Yazı ve düzen/Avatar',
  component: Avatar,
  args: { name: 'Deniz' },
  parameters: { center: true },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const City: Story = { args: { name: 'Mira', city: 'istanbul', size: 'lg' } };
export const Item: Story = { args: { name: 'Ada', item: SuitcaseIcon, ink: 'street-light', size: 'lg' } };
/** Ad henüz yazılmadıysa pati izi durur. */
export const Unnamed: Story = { args: { name: '', ink: 'dusk' } };

/** Boylar, mürekkepler, damgalar ve nesneler. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      <Stack direction="horizontal" gap="sm" align="center">
        {avatarSizes.map((size) => (
          <Avatar key={size} name="Deniz" size={size} />
        ))}
        <Avatar name="" size="lg" ink="dusk" />
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        {avatarInks.map((ink, index) => (
          <Avatar key={ink} name={['Deniz', 'Mira', 'Ada', 'Emre', 'Lina'][index]!} ink={ink} />
        ))}
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        {firstCities.map((city) => (
          <Avatar key={city} name="Mira" city={city} size="lg" />
        ))}
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        <Avatar name="Ada" item={SuitcaseIcon} ink="street-light" size="lg" />
        <Avatar name="Emre" item={CameraIcon} ink="city-park" size="lg" />
        <Avatar name="Lina" item={CompassIcon} ink="night-train" size="lg" />
        <Avatar name="Deniz" item={BackpackIcon} ink="dusk" />
      </Stack>
      <Stack direction="horizontal" gap="xs" align="center">
        <Avatar name="Deniz" size="sm" decorative />
        <Text size="label">Deniz</Text>
      </Stack>
    </Stack>
  ),
};
