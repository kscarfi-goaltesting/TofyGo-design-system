import { iconSizes, iconTones } from '@ds/core';
import { type IconData, BellIcon, CalendarIcon, CheckCircleIcon, FlashcardsIcon, HomeIcon, InkIcon, ListenIcon, ListeningIcon, MemoryGameIcon, MyJourneyIcon, NotYetIcon, PassportIcon, EmblemIcon, ReadingIcon, SettingsIcon, SpeakingIcon, StarIcon, TrashIcon, WordDetectiveIcon, WritingIcon } from '@ds/icons';
import { Icon, Stack, Text } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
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

const set = [ReadingIcon, ListeningIcon, SpeakingIcon, WritingIcon, FlashcardsIcon, MemoryGameIcon, WordDetectiveIcon, MyJourneyIcon, PassportIcon, InkIcon, EmblemIcon, HomeIcon, BellIcon, SettingsIcon, CheckCircleIcon, NotYetIcon, CalendarIcon, ListenIcon];

const Tone = ({ tone, icon }: { tone: (typeof iconTones)[number]; icon: IconData }) => (
  <Stack gap="xs" align="center">
    <Icon icon={icon} size="lg" tone={tone} />
    <Text size="helper">{tone}</Text>
  </Stack>
);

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
        {iconTones
          .filter((tone) => tone !== 'danger')
          .map((tone) => (
            <Tone key={tone} tone={tone} icon={PassportIcon} />
          ))}
      </Stack>
      <AdultOnly>
        <Stack direction="horizontal">
          <Tone tone="danger" icon={TrashIcon} />
        </Stack>
      </AdultOnly>
    </Stack>
  ),
};
