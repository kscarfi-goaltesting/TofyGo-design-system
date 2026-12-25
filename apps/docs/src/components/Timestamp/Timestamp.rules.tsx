import type { ReactNode } from 'react';
import { Card, DescriptionList, Stack, Text, Timestamp } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const MINUTE = 60_000;
const now = Date.now();
const lesson = now - 12 * MINUTE;
const tomorrow = new Date(now + 24 * 60 * MINUTE).setHours(10, 0, 0, 0);
const last = (when: ReactNode) => <DescriptionList items={[{ id: 'last', term: 'Last lesson', description: when }]} />;
const plan = (when: ReactNode) => (
  <Card>
    <Text>The Family plan renews: {when}</Text>
  </Card>
);
const Lessons = ({ first, second, third }: Record<'first' | 'second' | 'third', ReactNode>) => (
  <DescriptionList
    items={[
      { id: 'first', term: 'Listening', description: first },
      { id: 'second', term: 'Reading', description: second },
      { id: 'third', term: 'Speaking', description: third },
    ]}
  />
);

export default {
  'near-in-words': {
    do: last(<Timestamp value={lesson} />),
    dont: last(<Timestamp value={lesson} format="full" />),
  },
  'exact': {
    do: plan(<Timestamp value={tomorrow} format="full" />),
    dont: plan(<Timestamp value={tomorrow} />),
  },
  'one-way': {
    do: <Lessons first={<Timestamp value={lesson} />} second={<Timestamp value={lesson - 9 * MINUTE} />} third={<Timestamp value={lesson - 21 * MINUTE} />} />,
    dont: <Lessons first={<Timestamp value={lesson} />} second={<Timestamp value={lesson - 9 * MINUTE} format="full" />} third={<Timestamp value={lesson - 21 * MINUTE} format="time" />} />,
  },
  'words-around': {
    do: (
      <Card>
        <Stack gap="xs">
          <Text strong>Report sent</Text>
          <Timestamp value={lesson} size="helper" tone="soft" />
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Timestamp value={lesson} />
      </Card>
    ),
  },
} satisfies RuleExamples;
