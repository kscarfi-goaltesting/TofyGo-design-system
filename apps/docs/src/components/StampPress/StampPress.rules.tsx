import { Button, PassportPage, Stack, StampPress } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const stamps = [
  { city: 'istanbul', stamped: true, note: '24 May', mark: { x: 0.2, y: 0.2, turn: -6, ink: 1 } },
  { city: 'london', stamped: true, note: '2 June' },
] as const;
const mark = { x: 0.8, y: 0.4, turn: 5, ink: 0.7 };

export default {
  'own-hand': {
    do: <StampPress city="london" stamps={stamps} />,
    dont: <PassportPage title="My passport" stamps={stamps} newStamp="london" />,
  },
  'no-redo': {
    do: (
      <StampPress city="london" stamps={stamps} value={mark}>
        <Button fullWidth>Go to Tokyo</Button>
      </StampPress>
    ),
    dont: (
      <StampPress city="london" stamps={stamps} value={mark}>
        <Button fullWidth variant="secondary">
          Try again
        </Button>
      </StampPress>
    ),
  },
  'one-job': {
    do: <StampPress city="london" stamps={stamps} />,
    dont: (
      <Stack gap="sm" align="stretch">
        <StampPress city="london" stamps={stamps} />
        <Button fullWidth>Go to Tokyo</Button>
      </Stack>
    ),
  },
} satisfies RuleExamples;
