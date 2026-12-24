import { Card, ReportBars, Stack } from '@tofygo/ui';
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
  args: {
    caption: 'Yeniden bakılacak soru türleri, 4B sınıfı',
    items: [
      { id: 'context', label: 'Kelimenin anlamını cümlenin gelişinden çıkarma', value: 1240 },
      { id: 'inference', label: 'Okuduğunu anlama ve değerlendirebilme', value: 860 },
      { id: 'detail', label: 'Ayrıntı', value: 9 },
    ],
  },
};
export const Loading: Story = { args: { loading: true } };
export const Empty: Story = { args: { items: [] } };

/** İki boy, sıfır, eşit en uzun, yükleme ve boş hâl. */
export const Overview: Story = {
  render: (args) => (
    <Stack gap="xl" align="stretch">
      <ReportBars {...args} />
      <ReportBars {...args} {...Equal.args} size="lg" />
      <ReportBars caption="Class 4B, speaking" items={[]} loading />
      <ReportBars caption="Class 4B, writing" items={[]} />
    </Stack>
  ),
};
