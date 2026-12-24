import { AlertIcon } from '@tofygo/icons';
import { Card, ChildRow, List } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const nothing = () => {};

export default {
  'last-work': {
    do: (
      <Card>
        <List label="Class 4B">
          <ChildRow name="Ada" activity="Listening in Tokyo, today" avatar={{ city: 'tokyo' }} onPress={nothing} />
          <ChildRow name="Deniz" activity="Finished London, yesterday" avatar={{ city: 'london' }} onPress={nothing} />
        </List>
      </Card>
    ),
    dont: (
      <Card>
        <List label="Class 4B, by points">
          <ChildRow name="1. Deniz" activity="320 points" avatar={{ city: 'london' }} onPress={nothing} />
          <ChildRow name="24. Ada" activity="40 points" avatar={{ city: 'tokyo' }} onPress={nothing} />
        </List>
      </Card>
    ),
  },
  'no-absence': {
    do: (
      <Card>
        <ChildRow name="Mira" activity="Next: speaking in Istanbul" avatar={{ city: 'istanbul' }} onPress={nothing} />
      </Card>
    ),
    dont: (
      <Card>
        <ChildRow name="Mira" activity="Not active for 6 days" avatar={{ city: 'istanbul' }} onPress={nothing} />
      </Card>
    ),
  },
  'calm-avatar': {
    do: (
      <Card>
        <ChildRow name="Ada" activity="Listening in Tokyo, today" avatar={{ city: 'tokyo' }} onPress={nothing} />
      </Card>
    ),
    dont: (
      <Card>
        <ChildRow name="Ada" activity="Listening in Tokyo, today" avatar={{ item: AlertIcon, ink: 'street-light' }} onPress={nothing} />
      </Card>
    ),
  },
} satisfies RuleExamples;
