import { Card, Heading, SegmentedControl, Stack, Switch, ThemeSwitch } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const still = () => {};

export default {
  'keep-auto': {
    do: <ThemeSwitch value="auto" onChange={still} />,
    dont: (
      <SegmentedControl
        label="Theme"
        options={[
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
        ]}
      />
    ),
  },
  'not-a-switch': {
    do: <ThemeSwitch value="dark" onChange={still} />,
    dont: <Switch label="Theme" defaultChecked />,
  },
  'in-settings': {
    do: (
      <Card>
        <Stack gap="sm">
          <Heading level={3}>Settings</Heading>
          <ThemeSwitch value="light" onChange={still} />
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="sm">
          <Heading level={3}>What do you hear?</Heading>
          <ThemeSwitch value="light" onChange={still} />
        </Stack>
      </Card>
    ),
  },
} satisfies RuleExamples;
