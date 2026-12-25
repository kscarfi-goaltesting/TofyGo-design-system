import { Button, Grid, ReportBars, ReportCard, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const week = [
  { id: 'reading', label: 'Reading', value: 25 },
  { id: 'listening', label: 'Listening', value: 40 },
  { id: 'speaking', label: 'Speaking', value: 10 },
  { id: 'writing', label: 'Writing', value: 15 },
];
const questions = [
  { id: 'context', label: 'Words in context', value: 11 },
  { id: 'inference', label: 'Inference', value: 9 },
  { id: 'main', label: 'Main idea', value: 6 },
];
const start = (
  <Button size="md">
    Open lesson
  </Button>
);

const meta = {
  id: 'report-card',
  title: 'Bileşenler/Rapor/ReportCard',
  component: ReportCard,
  args: {
    title: 'Deniz’s week',
    summary: 'Deniz can now follow a short talk about a city.',
    children: <ReportBars caption="Minutes this week" items={week} />,
    nextStep: 'Speaking with one word at a time, 10 minutes.',
    action: start,
  },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof ReportCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Başlık yazar; özetin, içeriğin ve yapılacak işin yerini sabit çizgiler tutar. */
export const Loading: Story = { args: { loading: true } };
/** İlk dersten önce: rapor yoktur ama yapılacak iş yazar. */
export const Empty: Story = { args: { summary: undefined, children: undefined, nextStep: 'The first lesson: listening, 10 minutes.' } };

/** İki boy, yükleme ve boş hâl. */
export const Overview: Story = {
  render: (args) => (
    <Stack gap="md" align="stretch">
      <ReportCard {...args} size="lg" title="Class 4B, listening" summary="The class can now find the place in a short talk." nextStep="Guess a word from the sentence around it.">
        <ReportBars size="lg" caption="Questions to look at again" items={questions} />
      </ReportCard>
      <ReportCard {...args} action={undefined} />
      <Grid itemWidth="md" maxColumns={2}>
        <ReportCard title="Class 4B, reading" nextStep="Open the first reading lesson." loading />
        <ReportCard title="Class 4B, writing" nextStep="Open the first writing lesson." />
      </Grid>
    </Stack>
  ),
};
