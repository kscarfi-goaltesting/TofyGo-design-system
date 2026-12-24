import { avatarSizes } from '@tofygo/core';
import { SuitcaseIcon } from '@tofygo/icons';
import { AvatarGroup, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const people = [
  { id: '1', name: 'Deniz', ink: 'passport' },
  { id: '2', name: 'Mira', ink: 'street-light' },
  { id: '3', name: 'Ada', ink: 'city-park', item: SuitcaseIcon },
  { id: '4', name: 'Emre', ink: 'dusk' },
  { id: '5', name: 'Lina', ink: 'night-train' },
  { id: '6', name: 'Kaan', ink: 'passport' },
  { id: '7', name: 'Ece', ink: 'street-light' },
  { id: '8', name: 'Bora', ink: 'city-park' },
] as const;

const meta = {
  id: 'avatar-group',
  title: 'Bileşenler/Yazı ve düzen/AvatarGroup',
  component: AvatarGroup,
  args: { label: 'Class 4A', avatars: people, max: 5 },
  parameters: { center: true },
} satisfies Meta<typeof AvatarGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Herkes sığıyorsa sayı yazılmaz. */
export const Family: Story = { args: { label: 'Family', avatars: people.slice(0, 3), size: 'lg' } };
/** Üç boy ve dolu sınıf. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      {avatarSizes.map((size) => (
        <AvatarGroup key={size} label="Class 4A" avatars={people} max={4} size={size} />
      ))}
      <AvatarGroup label="Class 4B" avatars={people} />
    </Stack>
  ),
};
