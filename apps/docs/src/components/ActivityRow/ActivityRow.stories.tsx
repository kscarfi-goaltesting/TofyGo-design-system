import { listItemSizes } from '@tofygo/core';
import { ListeningIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@tofygo/icons';
import { ActivityRow, Card, List, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'activity-row',
  title: 'Bileşenler/Rapor/ActivityRow',
  component: ActivityRow,
  args: { title: 'Listening in London', time: 'Today, 17:40', result: '8 of 10 words', icon: ListeningIcon },
  parameters: { audience: 'adult' },
  decorators: [
    (Story) => (
      <Card>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof ActivityRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Satır bir sayfaya gidiyorsa ok kendiliğinden gelir. */
export const Pressable: Story = { args: { onPress: () => {} } };
/** Bir günün işleri. */
export const Day: Story = {
  render: () => (
    <List label="Deniz today">
      <ActivityRow title="Listening in London" time="Today, 17:40" result="8 of 10 words" icon={ListeningIcon} onPress={() => {}} />
      <ActivityRow title="Speaking in London" time="Today, 17:25" result="Said it twice" icon={SpeakingIcon} onPress={() => {}} />
      <ActivityRow title="Reading in Istanbul" time="Yesterday, 18:05" result="Finished" icon={ReadingIcon} onPress={() => {}} />
    </List>
  ),
};

/** Üç boy, dokunulan ve yalnızca okunan satır, uzun metin. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md" align="stretch">
      <List label="Sizes">
        {listItemSizes.map((size) => (
          <ActivityRow key={size} size={size} title="Listening in London" time="Today, 17:40" result="8 of 10 words" icon={ListeningIcon} onPress={() => {}} />
        ))}
      </List>
      <List label="Kinds">
        <ActivityRow title="Reading in Istanbul" time="Yesterday, 18:05" result="Finished" icon={ReadingIcon} />
        <ActivityRow title="İstanbul’da kısa bir mektup yazma görevi" time="21 Aralık Pazartesi, 18:05" result="Üç cümleyi kendisi yazdı" icon={WritingIcon} onPress={() => {}} />
      </List>
    </Stack>
  ),
};
