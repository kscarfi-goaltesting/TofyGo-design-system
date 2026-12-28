import { TrashIcon } from '@ds/icons';
import { Button, Card, FoldCard, Heading, Stack } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const folded = { label: 'Class 4B', open: false, onOpenChange: () => {}, children: null };

export default {
  'say-the-choice': {
    do: <FoldCard {...folded} summary={['First words', 'Autumn term']} />,
    dont: <FoldCard {...folded} summary={['Saved']} />,
  },
  'two-or-three': {
    do: <FoldCard {...folded} summary={['First words', 'Autumn term']} />,
    dont: <FoldCard {...folded} summary={['Class 4B', 'First words', 'Animals and food', 'Autumn term', 'A short story every Friday']} />,
  },
  'next-first': {
    do: (
      <FoldCard
        {...folded}
        summary={['First words', 'Autumn term']}
        below={
          <Card>
            <Stack gap="md">
              <Heading level={3}>Children join with a card</Heading>
              <Button>Print the cards</Button>
            </Stack>
          </Card>
        }
      />
    ),
    dont: (
      <FoldCard
        {...folded}
        summary={['First words', 'Autumn term']}
        below={
          <Card>
            <Stack gap="md">
              <Heading level={3}>Delete the class</Heading>
              <Button variant="secondary" icon={TrashIcon}>
                Delete the class
              </Button>
            </Stack>
          </Card>
        }
      />
    ),
  },
} satisfies RuleExamples;
