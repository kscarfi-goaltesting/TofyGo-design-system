import { avatarSizes } from '@ds/core';
import { SuitcaseIcon } from '@ds/icons';
import { AvatarGroup, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const people = [
  { id: '1', name: 'Deniz', color: 1 },
  { id: '2', name: 'Mira', color: 4 },
  { id: '3', name: 'Ada', color: 3, item: SuitcaseIcon },
  { id: '4', name: 'Emre', color: 2 },
  { id: '5', name: 'Lina', color: 5 },
  { id: '6', name: 'Kaan', color: 1 },
  { id: '7', name: 'Ece', color: 4 },
  { id: '8', name: 'Bora', color: 3 },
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
/** Tam daireler birbirinin üstüne biner. */
export const Circle: Story = { args: { shape: 'circle' } };
/** Üç boy, iki biçim ve dolu sınıf. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      {avatarSizes.map((size) => (
        <AvatarGroup key={size} label="Class 4A" avatars={people} max={4} size={size} />
      ))}
      {avatarSizes.map((size) => (
        <AvatarGroup key={size} label="Class 4A" avatars={people} max={4} size={size} shape="circle" />
      ))}
      <AvatarGroup label="Class 4B" avatars={people} />
    </Stack>
  ),
};
