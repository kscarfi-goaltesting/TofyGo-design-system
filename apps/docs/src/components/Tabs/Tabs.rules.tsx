import { Button, Stack, Tabs } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const make = (...labels: string[]) => labels.map((label) => ({ id: label, label, content: 'Istanbul and London.' }));

export default {
  'same-level': {
    do: <Tabs label="My passport" tabs={make('Stamps', 'Words', 'Days')} />,
    dont: <Tabs label="My passport" tabs={make('Stamps', 'Settings', 'Help')} />,
  },
  'short-names': {
    do: <Tabs label="My passport" tabs={make('Stamps', 'Words')} />,
    dont: <Tabs label="My passport" tabs={make('See all my stamps', 'Words that I know')} />,
  },
  'no-hidden-work': {
    do: (
      <Stack>
        <Tabs label="Report" tabs={make('Skills', 'Days')} />
        <Button>Print</Button>
      </Stack>
    ),
    dont: <Tabs label="Report" tabs={[...make('Skills'), { id: 'last', label: 'Days', content: <Button>Print</Button> }]} defaultValue="last" />,
  },
} satisfies RuleExamples;
