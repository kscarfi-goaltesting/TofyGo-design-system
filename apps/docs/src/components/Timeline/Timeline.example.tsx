import { ListeningIcon, PassportStampIcon } from '@ds/icons';
import { Card, Heading, Stack, Timeline } from '@ds/ui';

const events = [
  { id: 'stamp', title: 'London stamp earned', description: 'Ten words, all said out loud.', at: '2026-12-22T14:40:00Z', icon: PassportStampIcon, tone: 'correct' },
  { id: 'listening', title: 'Listening in London', description: '8 of 10 words', at: '2026-12-21T15:05:00Z', icon: ListeningIcon },
  { id: 'report', title: 'Weekly report sent', at: '2026-12-20T15:00:00Z' },
] as const;

export default function Example() {
  return (
    <Card>
      <Stack gap="md">
        <Heading level={2}>Deniz this week</Heading>
        <Timeline label="Deniz this week" entries={events} empty="The first lesson will show here." />
      </Stack>
    </Card>
  );
}
