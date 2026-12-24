import { Card, CityWindow, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const window = <CityWindow city="london" label="Open London" onEnter={() => {}} />;

export default {
  'one-window': {
    do: window,
    dont: (
      <Stack gap="sm" align="stretch">
        {window}
        <CityWindow city="tokyo" label="Open Tokyo" onEnter={() => {}} />
      </Stack>
    ),
  },
  'open': { do: window, dont: <Card>{window}</Card> },
  'label': {
    do: window,
    dont: (
      <Stack gap="xs" align="stretch">
        {window}
        <Text align="center">Tap the big paw above to begin your London adventure</Text>
      </Stack>
    ),
  },
} satisfies RuleExamples;
