import { Button, Collapsible, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'say-what': {
    do: <Collapsible label="Show the words">suitcase, ticket, map</Collapsible>,
    dont: <Collapsible label="More">suitcase, ticket, map</Collapsible>,
  },
  'optional': {
    do: (
      <Stack>
        <Text>Find the suitcase.</Text>
        <Collapsible label="Show a hint">It is next to the map.</Collapsible>
        <Button>Check</Button>
      </Stack>
    ),
    dont: (
      <Stack>
        <Text>Find the suitcase.</Text>
        <Collapsible label="Show more" defaultOpen>
          <Button>Check</Button>
        </Collapsible>
      </Stack>
    ),
  },
  'one': {
    do: <Collapsible label="Show the words">suitcase, ticket, map</Collapsible>,
    dont: (
      <Stack gap="none">
        {['Show the words', 'Show the text', 'Show the map', 'Show the photo'].map((label) => (
          <Collapsible key={label} label={label}>
            Text
          </Collapsible>
        ))}
      </Stack>
    ),
  },
} satisfies RuleExamples;
