import { Button, ReportBars, ReportCard } from '@tofygo/ui';

const minutes = [
  { id: 'reading', label: 'Reading', value: 25, valueLabel: '25 min' },
  { id: 'listening', label: 'Listening', value: 40, valueLabel: '40 min' },
  { id: 'speaking', label: 'Speaking', value: 10, valueLabel: '10 min' },
];

export default function Example({ loading, onOpenLesson }: { loading?: boolean; onOpenLesson?: () => void }) {
  return (
    <ReportCard
      title="Deniz’s week"
      summary="Deniz can now follow a short talk about a city."
      nextStep="Speaking with one word at a time, 10 minutes."
      action={
        <Button size="md" onPress={onOpenLesson}>
          Open lesson
        </Button>
      }
      loading={loading}
    >
      <ReportBars caption="Minutes this week" items={minutes} />
    </ReportCard>
  );
}
