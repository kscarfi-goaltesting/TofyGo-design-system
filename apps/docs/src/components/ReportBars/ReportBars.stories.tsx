import { useState } from 'react';
import type { ReportBarsProps } from '@ds/core';
import { Card, List, ListItem, ReportBars, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const looksAgain = [
  { id: 'context', label: 'Words in context', value: 11 },
  { id: 'inference', label: 'Inference', value: 9 },
  { id: 'main', label: 'Main idea', value: 6 },
  { id: 'detail', label: 'Detail', value: 3 },
  { id: 'purpose', label: 'Purpose', value: 0 },
];

const meta = {
  id: 'report-bars',
  title: 'Bileşenler/Rapor/ReportBars',
  component: ReportBars,
  args: { caption: 'Question types to look at again, Class 4B', items: looksAgain },
  argTypes: { marks: { options: ['bar', 'count'] } },
  parameters: { audience: 'adult' },
  decorators: [
    (Story) => (
      <Card>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof ReportBars>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Eşit en uzunların ikisi de Passport olur. */
export const Equal: Story = {
  args: {
    caption: 'Minutes this week, Deniz',
    items: [
      { id: 'reading', label: 'Reading', value: 40, valueLabel: '40 min' },
      { id: 'listening', label: 'Listening', value: 40, valueLabel: '40 min' },
      { id: 'speaking', label: 'Speaking', value: 5, valueLabel: '5 min' },
    ],
  },
};
/** Uzun Türkçe adlar alt satıra iner, çubuklar aynı ölçekte kalır. */
export const LongLabels: Story = {
  parameters: { audit: { ignore: ['word'], why: 'Kelime telefon ekranından uzun: bölünmeden sığmaz.' } },
  args: {
    caption: 'Yeniden bakılacak soru türleri, 4B sınıfı',
    items: [
      { id: 'context', label: 'Kelimenin anlamını cümlenin gelişinden çıkarma', value: 1240 },
      { id: 'inference', label: 'Okuduğunu anlama ve değerlendirebilme', value: 860 },
      { id: 'detail', label: 'Ayrıntı', value: 9 },
    ],
  },
};
const tasks: Partial<ReportBarsProps> = {
  caption: 'Tasks finished this week, Deniz',
  max: 5,
  items: [
    { id: 'reading', label: 'Reading', value: 5 },
    { id: 'listening', label: 'Listening', value: 4 },
    { id: 'speaking', label: 'Speaking', value: 3 },
    { id: 'writing', label: 'Writing', value: 0 },
  ],
};
/** Her iş küçük bir kare: sayı küçükken saymak, çubuğu ölçmekten kolaydır. Boş kareler ölçeği gösterir. */
export const Count: Story = { args: { ...tasks, marks: 'count' } };
/** Her iş bir amblem. Amblem markanın imzasıdır, sayı birimi değildir: yeni ekranda `count` seçilir. */
export const Emblems: Story = { args: { ...tasks, marks: 'emblem' } };

const asked: Partial<ReportBarsProps> = {
  caption: 'Children who asked to listen or read again',
  items: [
    { id: 'context', label: 'Words in context', value: 5 },
    { id: 'main', label: 'Main idea', value: 3 },
    { id: 'between', label: 'Between the lines', value: 2 },
  ],
};
const names: Record<string, string[]> = { context: ['Alya', 'Beren', 'Cem', 'Ece', 'Kaan'], main: ['Ada', 'Defne', 'Umut'], between: ['Beren', 'Naz'] };
const Asked = ({ id }: { id: string }) => (
  <List label="Children">
    {names[id]!.map((name) => (
      <ListItem key={name} size="sm" title={name} />
    ))}
  </List>
);
/** Satıra basılınca adları yandaki parça gösterir. Biri her zaman seçilidir: o parça boş kalmaz. */
export const Selecting: Story = {
  args: asked,
  render: function Render(args) {
    const [id, setId] = useState<string | null>('context');
    return (
      <Stack gap="md">
        <ReportBars {...args} selected={id} onSelectedChange={setId} />
        <Asked id={id!} />
      </Stack>
    );
  },
};
/** Yanda yer yoksa ayrıntı satırın altında açılır. Yeniden basınca kapanır. */
export const Opening: Story = {
  args: asked,
  render: function Render(args) {
    const [id, setId] = useState<string | null>('main');
    return <ReportBars {...args} selected={id} onSelectedChange={setId} detail={(open) => <Asked id={open} />} />;
  },
};
export const Loading: Story = { args: { loading: true } };
export const Empty: Story = { args: { items: [] } };

/** İki boy, sıfır, eşit en uzun, sayılan kareler, basılan satırlar, yükleme ve boş hâl. */
export const Overview: Story = {
  render: (args) => (
    <Stack gap="xl" align="stretch">
      <ReportBars {...args} />
      <ReportBars {...args} {...Equal.args} size="lg" />
      <ReportBars {...args} {...Count.args} />
      <ReportBars {...args} {...Count.args} size="lg" />
      <ReportBars {...args} {...asked} selected="context" />
      <ReportBars caption="Class 4B, speaking" items={[]} loading />
      <ReportBars caption="Class 4B, writing" items={[]} />
    </Stack>
  ),
};
