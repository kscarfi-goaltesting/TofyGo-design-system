import { listItemSizes } from '@ds/core';
import { ListeningIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@ds/icons';
import { ActivityRow, AppProvider, Card, List, Stack, Timestamp } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const MINUTE = 60_000;
/** `minutes` dakika önce. Dakikaya yuvarlanan ISO metni, kopyalanan kodda okunur. */
const ago = (minutes: number) => new Date((Math.floor(Date.now() / MINUTE) - minutes) * MINUTE).toISOString();
/** `days` gün önce, o saatte. */
const before = (days: number, hour: number, minute: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

const meta = {
  id: 'activity-row',
  title: 'Bileşenler/Rapor/ActivityRow',
  component: ActivityRow,
  args: { title: 'Listening in London', time: <Timestamp value={ago(12)} />, result: '8 of 10 words', icon: ListeningIcon },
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
      <ActivityRow title="Listening in London" time={<Timestamp value={ago(12)} />} result="8 of 10 words" icon={ListeningIcon} onPress={() => {}} />
      <ActivityRow title="Speaking in London" time={<Timestamp value={ago(27)} />} result="Said it twice" icon={SpeakingIcon} onPress={() => {}} />
      <ActivityRow title="Reading in Istanbul" time={<Timestamp value={ago(45)} />} result="Finished" icon={ReadingIcon} onPress={() => {}} />
    </List>
  ),
};

/** Üç boy, dokunulan ve yalnızca okunan satır, hazır yazıyla verilen zaman, uzun metin. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md" align="stretch">
      <List label="Sizes">
        {listItemSizes.map((size) => (
          <ActivityRow key={size} size={size} title="Listening in London" time={<Timestamp value={ago(12)} />} result="8 of 10 words" icon={ListeningIcon} onPress={() => {}} />
        ))}
      </List>
      <List label="Kinds">
        <ActivityRow title="Reading in Istanbul" time={<Timestamp value={before(1, 18, 5)} />} result="Finished" icon={ReadingIcon} />
        <ActivityRow title="Speaking in London" time="Week 3" result="Said it twice" icon={SpeakingIcon} />
      </List>
      <AppProvider locale="tr">
        <List label="Uzun metin">
          <ActivityRow title="İstanbul’da kısa bir mektup yazma görevi" time={<Timestamp value={before(3, 18, 5)} />} result="Üç cümleyi kendisi yazdı" icon={WritingIcon} onPress={() => {}} />
        </List>
      </AppProvider>
    </Stack>
  ),
};
