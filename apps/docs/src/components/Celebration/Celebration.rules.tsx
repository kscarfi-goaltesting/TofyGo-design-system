import { Celebration, Heading, Stack, Surface, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const nothing = () => {};

export default {
  'says-what': {
    do: <Celebration kind="task" title="You read the whole map!" stars={3} onAction={nothing} />,
    dont: <Celebration kind="task" title="Amazing! Super! Wow!" stars={3} onAction={nothing} />,
  },
  'no-score': {
    do: <Celebration kind="task" title="Task done!" stars={2} ink={2} onAction={nothing} />,
    dont: <Celebration kind="task" title="Task done! 8/10, 80%" stars={2} ink={2} onAction={nothing} />,
  },
  'one-moment': {
    do: <Celebration kind="city" city="london" title="We were here!" onAction={nothing} />,
    dont: (
      <Surface tone="passport" rounded>
        <Stack gap="xs">
          <Heading level={3}>Correct! Question 3</Heading>
          <Text>A full screen after every answer</Text>
        </Stack>
      </Surface>
    ),
  },
} satisfies RuleExamples;
