import { timelineSizes, type TimelineEntry } from '@ds/core';
import { ListeningIcon, MailIcon, PassportStampIcon, SpeakingIcon, TrashIcon } from '@ds/icons';
import { AppProvider, Button, Card, Heading, Stack, Timeline } from '@ds/ui';
import { useState } from 'react';
import type { Meta, StoryObj } from '../../story.ts';

/** Bugünden `days` gün önce, o saatte. Sabah dokuzdan önce bakılırsa bir gün daha geri: örnek olay gelecekte durmaz. */
const at = (days: number, hour: number, minute: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days - (date.getHours() < 9 ? 1 : 0));
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

const week: TimelineEntry[] = [
  { id: 'stamp', title: 'London stamp earned', description: 'Ten words, all said out loud.', at: at(0, 8, 40), icon: PassportStampIcon, tone: 'correct' },
  { id: 'listening', title: 'Listening in London', description: '8 of 10 words', at: at(0, 8, 12), icon: ListeningIcon },
  { id: 'voice', title: 'Speaking task is waiting', description: 'The microphone was off.', at: at(1, 18, 5), tone: 'not-yet' },
  { id: 'report', title: 'Weekly report sent', at: at(3, 18, 0), icon: MailIcon, tone: 'info' },
];
const plain: TimelineEntry[] = week.map(({ id, title, description, at }) => ({ id, title, description, at }));

const meta = {
  id: 'timeline',
  title: 'Bileşenler/Veri ve içerik/Timeline',
  component: Timeline,
  args: { label: 'Deniz this week', entries: week },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof Timeline>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** İkon ve ton verilmezse yol daralır, noktalar kenara yaslanır. */
export const Plain: Story = { args: { entries: plain } };
/** Tek satırlık olaylar: yan sütun, küçük kart. */
export const Small: Story = { args: { size: 'sm', entries: week.map(({ description: _, ...entry }) => entry) } };
/** İlk olay gelmeden önce. */
export const Empty: Story = { args: { entries: [], empty: 'The first lesson will show here.' } };
/** Zaman yazıyla verilirse olduğu gibi durur, gün başlığı olmaz. */
export const InWords: Story = {
  args: {
    label: 'First month',
    entries: [
      { id: '3', title: 'The first report', description: 'It comes by email every Friday.', at: 'Week 3' },
      { id: '2', title: 'The first stamp', description: 'One city, about eight lessons.', at: 'Week 2' },
      { id: '1', title: 'The first lesson', description: 'Your child picks a city and starts.', at: 'Week 1' },
    ],
  },
};
/** Yeni olay yerine oturur, öbürleri kayarak yer açar. */
export const Live: Story = {
  render: function Render(args) {
    const [added, setAdded] = useState<TimelineEntry[]>([]);
    const word = added.length + 1;
    return (
      <Stack gap="md" align="start">
        <Button variant="secondary" onPress={() => setAdded([{ id: `word-${word}`, title: `Word ${word} said`, at: Date.now(), icon: SpeakingIcon }, ...added])}>
          Add an event
        </Button>
        <Timeline {...args} entries={[...added, ...week]} />
      </Stack>
    );
  },
};

/** İki boy, dört ton, ikonsuz hâl, boş hâl, uzun metin ve Türkçe gün adları. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md" align="stretch">
      {timelineSizes.map((size) => (
        <Card key={size}>
          <Stack gap="md">
            <Heading level={3}>Deniz this week</Heading>
            <Timeline label="Deniz this week" size={size} entries={week} />
          </Stack>
        </Card>
      ))}
      <AppProvider locale="tr">
        <Card>
          <Stack gap="md">
            <Heading level={3}>Sınıfın geçmişi</Heading>
            <Timeline
              label="Sınıfın geçmişi"
              entries={[
                { id: 'delete', title: 'Bir öğrencinin kaydı silindi', description: 'Damgaları ve raporları da silindi. Bu iş geri alınamaz.', at: at(0, 7, 30), icon: TrashIcon, tone: 'danger' },
                { id: 'join', title: 'Yeni bir öğrenci sınıf koduyla katıldı ve ilk dersine başladı', at: at(400, 9, 5) },
              ]}
            />
          </Stack>
        </Card>
      </AppProvider>
      <Card>
        <Timeline label="Class 4B" entries={[]} />
      </Card>
      <Timeline label="Without icons" entries={plain} />
      <Timeline label="Without icons, small" size="sm" entries={plain} />
    </Stack>
  ),
};
