import { iconSizes, iconTones } from '@tofygo/core';
import { BellIcon, CheckCircleIcon, FlashcardsIcon, HomeIcon, InkIcon, ListenIcon, ListeningIcon, MemoryGameIcon, MyJourneyIcon, NotYetIcon, PassportIcon, PawIcon, ReadingIcon, RetryIcon, SettingsIcon, SpeakingIcon, StarIcon, WordDetectiveIcon, WritingIcon } from '@tofygo/icons';
import { Icon, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'icon',
  title: 'Bileşenler/Yazı ve düzen/Icon',
  component: Icon,
  args: { icon: ListenIcon, size: 'lg' },
  parameters: { center: true },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Playing: Story = { args: { playing: true, tone: 'primary' } };
export const WithLabel: Story = { args: { icon: StarIcon, label: 'Favourite' } };

const set = [ReadingIcon, ListeningIcon, SpeakingIcon, WritingIcon, FlashcardsIcon, MemoryGameIcon, WordDetectiveIcon, MyJourneyIcon, PassportIcon, InkIcon, PawIcon, HomeIcon, BellIcon, SettingsIcon, CheckCircleIcon, NotYetIcon, RetryIcon, ListenIcon];

export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      {iconSizes.map((size) => (
        <Stack key={size} direction="horizontal" gap="sm" wrap>
          {set.map((icon) => (
            <Icon key={icon.name} icon={icon} size={size} />
          ))}
        </Stack>
      ))}
      <Stack direction="horizontal" gap="md" wrap>
        {iconTones.map((tone) => (
          <Stack key={tone} gap="xs" align="center">
            <Icon icon={PassportIcon} size="lg" tone={tone} />
            <Text size="helper">{tone}</Text>
          </Stack>
        ))}
      </Stack>
    </Stack>
  ),
};
