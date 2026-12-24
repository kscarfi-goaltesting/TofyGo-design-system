import { ActionBar, Button } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const skip = (
  <Button variant="quiet" size="lg">
    Skip
  </Button>
);

export default {
  'one-main': {
    do: (
      <ActionBar secondary={skip}>
        <Button size="lg">Check</Button>
      </ActionBar>
    ),
    dont: (
      <ActionBar secondary={<Button size="lg">Skip</Button>}>
        <Button size="lg">Check</Button>
      </ActionBar>
    ),
  },
  'say-the-step': {
    do: (
      <ActionBar>
        <Button size="lg">Check</Button>
      </ActionBar>
    ),
    dont: (
      <ActionBar>
        <Button size="lg">OK</Button>
      </ActionBar>
    ),
  },
  'keep-in-place': {
    do: (
      <ActionBar secondary={skip}>
        <Button size="lg">Check</Button>
      </ActionBar>
    ),
    dont: (
      <ActionBar secondary={<Button size="lg">Check</Button>}>
        <Button variant="quiet" size="lg">
          Skip
        </Button>
      </ActionBar>
    ),
  },
} satisfies RuleExamples;
