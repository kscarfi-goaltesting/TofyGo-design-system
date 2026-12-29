import { avatarColors, avatarSizes } from '@ds/core';
import { firstCities } from '@ds/art';
import { BackpackIcon, CameraIcon, CompassIcon, SuitcaseIcon } from '@ds/icons';
import { Avatar, Stack, Text } from '@ds/ui';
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
export const Item: Story = { args: { name: 'Ada', item: SuitcaseIcon, color: 4, size: 'lg' } };
/** Tam daire: yanında başka yuvarlak parça varsa, örneğin bir hap butonu. */
export const Circle: Story = { args: { name: 'Mira', city: 'istanbul', size: 'lg', shape: 'circle' } };
/** Ad henüz yazılmadıysa pati izi durur. */
export const Unnamed: Story = { args: { name: '', color: 2 } };

/** Boylar, kişi renkleri, damgalar, nesneler ve iki biçim. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      <Stack direction="horizontal" gap="sm" align="center">
        {avatarSizes.map((size) => (
          <Avatar key={size} name="Deniz" size={size} />
        ))}
        <Avatar name="" size="lg" color={2} />
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        {avatarColors.map((color, index) => (
          <Avatar key={color} name={['Deniz', 'Mira', 'Ada', 'Emre', 'Lina'][index]!} color={color} />
        ))}
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        {firstCities.map((city) => (
          <Avatar key={city} name="Mira" city={city} size="lg" />
        ))}
      </Stack>
      <Stack direction="horizontal" gap="sm" wrap>
        <Avatar name="Ada" item={SuitcaseIcon} color={4} size="lg" />
        <Avatar name="Emre" item={CameraIcon} color={3} size="lg" />
        <Avatar name="Lina" item={CompassIcon} color={5} size="lg" />
        <Avatar name="Deniz" item={BackpackIcon} color={2} />
      </Stack>
      <Stack direction="horizontal" gap="sm" align="center" wrap>
        {avatarSizes.map((size) => (
          <Avatar key={size} name="Deniz" size={size} shape="circle" />
        ))}
        <Avatar name="Mira" city={firstCities[0]!} size="lg" color={4} shape="circle" />
        <Avatar name="Ada" item={SuitcaseIcon} color={3} size="lg" shape="circle" />
        <Avatar name="" size="lg" color={2} shape="circle" />
      </Stack>
      <Stack direction="horizontal" gap="xs" align="center">
        <Avatar name="Deniz" size="sm" decorative />
        <Text size="label">Deniz</Text>
      </Stack>
    </Stack>
  ),
};
