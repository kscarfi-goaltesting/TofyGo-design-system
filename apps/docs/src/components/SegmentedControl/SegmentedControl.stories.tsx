import { controlSizes } from '@ds/core';
import { BookIcon, ListeningIcon, SpeakingIcon } from '@ds/icons';
import { Card, SegmentedControl, Stack } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const levels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];
const practice = [
  { value: 'read', label: 'Read', icon: BookIcon },
  { value: 'listen', label: 'Listen', icon: ListeningIcon },
  { value: 'speak', label: 'Speak', icon: SpeakingIcon },
];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => ({ value: day, label: day }));

const meta = {
  id: 'segmented-control',
  title: 'Bileşenler/Form/SegmentedControl',
  component: SegmentedControl,
  args: { label: 'Level', options: levels },
  parameters: { center: true },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** İkon yazıyı destekler. Seçilen ikon bir kez kalkar ve oturur. */
export const WithIcons: Story = { args: { label: 'Practice', options: practice, fullWidth: true } };
/** Kabı doldurur, parçalar eşittir. */
export const FullWidth: Story = { args: { fullWidth: true, defaultValue: 'medium' } };
export const FiveOptions: Story = { args: { label: 'Practice day', options: days, defaultValue: 'Wed', fullWidth: true } };
/** Etiketi yalnızca ekran okuyucu okur. */
export const HiddenLabel: Story = { args: { hideLabel: true } };
export const DisabledOption: Story = { args: { options: levels.map((level) => ({ ...level, disabled: level.value === 'hard' })) } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'medium' } };
/** Sığmayan parça alt satıra iner, yazı kesilmez. */
export const LongLabels: Story = {
  args: {
    label: 'Rapor sıklığı',
    options: [
      { value: 'daily', label: 'Her günün sonunda' },
      { value: 'weekly', label: 'Haftada bir kez' },
      { value: 'never', label: 'Gönderme' },
    ],
    defaultValue: 'weekly',
  },
  parameters: { audience: 'adult' },
};

/** Bütün boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" horizontalFrom="md">
      <Stack gap="md" grow>
        {controlSizes.filter((size) => size !== 'xs').map((size) => (
          <SegmentedControl key={size} label={`Level, ${size}`} size={size} options={levels} defaultValue="medium" />
        ))}
        <AdultOnly>
          <SegmentedControl label="Level, xs" size="xs" options={levels} defaultValue="medium" />
        </AdultOnly>
      </Stack>
      <Stack gap="md" grow>
        <SegmentedControl label="Practice" options={practice} defaultValue="listen" fullWidth />
        <Card>
          <Stack gap="md">
            <SegmentedControl label="Practice day" options={days} defaultValue="Wed" fullWidth />
            <SegmentedControl label="One option is closed" options={levels.map((level) => ({ ...level, disabled: level.value === 'hard' }))} fullWidth />
            <SegmentedControl label="Closed" options={levels} defaultValue="medium" disabled fullWidth />
          </Stack>
        </Card>
      </Stack>
    </Stack>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
