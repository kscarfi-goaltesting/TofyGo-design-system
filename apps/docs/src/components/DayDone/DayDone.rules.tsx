import { Button, DayDone, Heading, Stack, Surface } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const nothing = () => {};

export default {
  'closing-wins': {
    do: <DayDone onClose={nothing} />,
    dont: (
      <Surface tone="finale" emblem="top-right">
        <Stack gap="md" align="stretch">
          <Heading level={1} align="center">
            That’s all for today!
          </Heading>
          <Button variant="accent" fullWidth>
            One more lesson
          </Button>
          <Button variant="quiet" fullWidth>
            Bye, Tofy
          </Button>
        </Stack>
      </Surface>
    ),
  },
  'no-numbers': {
    do: <DayDone description="Istanbul is in your passport." onClose={nothing} />,
    dont: <DayDone title="7 days in a row!" description="Don’t stop now. Come back tomorrow." onClose={nothing} />,
  },
  'gentle-break': {
    do: <DayDone reason="break" description="Your steps stay on the map." onClose={nothing} />,
    dont: <DayDone reason="break" title="Time is up." description="You used your 20 minutes." actionLabel="OK" onClose={nothing} />,
  },
} satisfies RuleExamples;
