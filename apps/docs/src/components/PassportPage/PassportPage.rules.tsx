import { Card, Grid, PassportPage, Stamp } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const two = [
  { city: 'istanbul', stamped: true },
  { city: 'london', stamped: true },
] as const;

export default {
  'page': {
    do: <PassportPage title="My passport" stamps={two} />,
    dont: (
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        <Card>
          <Stamp city="istanbul" tilt={0} />
        </Card>
        <Card>
          <Stamp city="london" tilt={0} />
        </Card>
      </Grid>
    ),
  },
  'next-few': {
    do: <PassportPage title="My passport" stamps={[...two, { city: 'tokyo', stamped: false }]} />,
    dont: (
      <PassportPage
        title="My passport"
        stamps={[
          { city: 'istanbul', stamped: true },
          { city: 'london', stamped: false },
          { city: 'tokyo', stamped: false },
          { city: 'cairo', stamped: false },
          { city: 'rio', stamped: false },
          { city: 'seoul', stamped: false },
        ]}
      />
    ),
  },
  'one-press': {
    do: <PassportPage title="My passport" stamps={two} />,
    dont: (
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        <Stamp city="istanbul" animated />
        <Stamp city="london" animated />
      </Grid>
    ),
  },
} satisfies RuleExamples;
