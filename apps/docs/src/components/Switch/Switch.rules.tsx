import { Button, Card, Stack, Switch } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'name-the-thing': {
    do: <Switch label="Sound" defaultChecked />,
    dont: <Switch label="Turn on the sound" defaultChecked />,
  },
  'works-now': {
    do: (
      <Card>
        <Switch label="Music" defaultChecked />
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="sm" align="stretch">
          <Switch label="Music" defaultChecked />
          <Button size="md">Save</Button>
        </Stack>
      </Card>
    ),
  },
  'no-pressure': {
    do: <Switch label="Reminders" description="One message a day, at 17:30." />,
    dont: <Switch label="Remind me every day" description="Tofy wants you to come back!" defaultChecked />,
  },
} satisfies RuleExamples;
