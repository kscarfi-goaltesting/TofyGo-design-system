import { Card, ReportBars } from '@tofygo/ui';

const minutes = { Reading: 25, Listening: 40, Speaking: 10, Writing: 0 };

export default function Example() {
  const items = Object.entries(minutes)
    .map(([label, value]) => ({ id: label, label, value, valueLabel: `${value} min` }))
    .sort((a, b) => b.value - a.value);
  return (
    <Card>
      <ReportBars caption="Minutes this week, Deniz" items={items} />
    </Card>
  );
}
