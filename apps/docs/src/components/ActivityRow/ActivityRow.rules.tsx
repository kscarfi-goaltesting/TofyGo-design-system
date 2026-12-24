import type { IconData } from '@tofygo/icons';
import { CheckCircleIcon, CloseCircleIcon, ListeningIcon, ReadingIcon } from '@tofygo/icons';
import { ActivityRow, Card, List } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const row = (title: string, time: string, result: string, icon: IconData = ListeningIcon) => (
  <Card>
    <ActivityRow title={title} time={time} result={result} icon={icon} />
  </Card>
);
const day = (listening: IconData, reading: IconData) => (
  <Card>
    <List label="Deniz today">
      <ActivityRow title="Listening in London" time="Today, 17:40" icon={listening} />
      <ActivityRow title="Reading in London" time="Today, 17:25" icon={reading} />
    </List>
  </Card>
);

export default {
  'words-not-score': {
    do: row('Listening in London', 'Today, 17:40', '8 of 10 words'),
    dont: row('Listening in London', 'Today, 17:40', '80%'),
  },
  'what-first': {
    do: row('Listening in London', 'Today, 17:40', '8 of 10 words'),
    dont: row('Today, 17:40', 'Listening in London', '8 of 10 words'),
  },
  'skill-icon': {
    do: day(ListeningIcon, ReadingIcon),
    dont: day(CheckCircleIcon, CloseCircleIcon),
  },
} satisfies RuleExamples;
