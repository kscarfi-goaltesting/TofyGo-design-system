import { Card, DescriptionList, Heading, Stack, Text, Timestamp } from '@ds/ui';
import { useState } from 'react';
import type { Meta, StoryObj } from '../../story.ts';

const MINUTE = 60_000;
/** Hikâyenin açıldığı an. Yeniden çizilince değişmez, yazı kendi kendine eskir. */
const useOpened = () => useState(Date.now)[0];
/** Bugünden `days` gün sonra, o saatte. Hikâye hangi gün açılırsa açılsın aynı cümleyi kurar. */
const on = (days: number, hour: number, minute: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.setHours(hour, minute, 0, 0);
};
const lastYear = new Date(new Date().getFullYear() - 1, 8, 7, 9, 0);

const meta = {
  id: 'timestamp',
  title: 'Bileşenler/Veri ve içerik/Timestamp',
  component: Timestamp,
  // Dakikaya yuvarlanan ISO metni, kopyalanan kodda okunur.
  args: { value: new Date((Math.floor(Date.now() / MINUTE) - 12) * MINUTE).toISOString() },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof Timestamp>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Günü ve saati birlikte yazar: kesin anın önemli olduğu yerde. */
export const Full: Story = { args: { value: on(-1, 17, 40), format: 'full' } };
/** Başka bir yazının içinde boyunu ve rengini oradan alır. */
export const InText: Story = {
  render: function Render() {
    const lesson = useOpened() - 12 * MINUTE;
    return (
      <Text size="helper" tone="soft">
        Report sent: <Timestamp value={lesson} />. Next report: <Timestamp value={on(1, 18, 0)} />.
      </Text>
    );
  },
};
/** Cümlenin ortasında söz küçük harfle başlar. */
export const Lowercase: Story = {
  render: () => (
    <Text>
      Deniz had a lesson <Timestamp value={on(-1, 17, 40)} lowercase />. The next report comes <Timestamp value={on(1, 18, 0)} lowercase />.
    </Text>
  ),
};

/** Uzaklaştıkça değişen yazı, dört yazılış, üç boy, sakin ton ve cümlenin içi. */
export const Overview: Story = {
  render: function Render() {
    const opened = useOpened();
    return (
      <Stack gap="md" align="stretch">
        <Card>
          <Stack gap="xs">
            <Heading level={3}>Lessons</Heading>
            <DescriptionList
              items={[
                { id: 'now', term: 'Deniz', description: <Timestamp value={opened} /> },
                { id: 'minutes', term: 'Ada', description: <Timestamp value={opened - 12 * MINUTE} /> },
                { id: 'yesterday', term: 'Kerem', description: <Timestamp value={on(-1, 17, 40)} /> },
                { id: 'year', term: 'Elif', description: <Timestamp value={on(-20, 18, 5)} /> },
                { id: 'far', term: 'Mert', description: <Timestamp value={lastYear} /> },
              ]}
            />
          </Stack>
        </Card>
        <Card>
          <Stack gap="xs">
            <Heading level={3}>One moment, four ways</Heading>
            <DescriptionList
              items={[
                { id: 'relative', term: 'relative', description: <Timestamp value={on(-1, 17, 40)} /> },
                { id: 'day', term: 'day', description: <Timestamp value={on(-1, 17, 40)} format="day" /> },
                { id: 'time', term: 'time', description: <Timestamp value={on(-1, 17, 40)} format="time" /> },
                { id: 'full', term: 'full', description: <Timestamp value={on(-1, 17, 40)} format="full" /> },
              ]}
            />
          </Stack>
        </Card>
        <Card>
          <Stack gap="sm">
            {(['body', 'label', 'helper'] as const).map((size) => (
              <Timestamp key={size} size={size} value={opened - 12 * MINUTE} />
            ))}
            <Timestamp value={opened - 12 * MINUTE} size="helper" tone="soft" />
            <Text>
              Deniz had a lesson <Timestamp value={on(-1, 17, 40)} lowercase />.
            </Text>
          </Stack>
        </Card>
      </Stack>
    );
  },
};
