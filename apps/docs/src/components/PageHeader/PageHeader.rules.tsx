import { PrinterIcon, SettingsIcon } from '@tofygo/icons';
import { Button, IconButton, PageHeader, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const back = () => {};

export default {
  'one-action': {
    do: <PageHeader title="Class 4B" onBack={back} action={<IconButton icon={PrinterIcon} label="Print" size="md" />} />,
    dont: (
      <PageHeader
        title="Class 4B"
        onBack={back}
        action={
          <Stack direction="horizontal" gap="none">
            <IconButton icon={PrinterIcon} label="Print" size="md" />
            <IconButton icon={SettingsIcon} label="Settings" size="md" />
          </Stack>
        }
      />
    ),
  },
  'name-the-place': {
    do: <PageHeader title="My passport" onBack={back} />,
    dont: <PageHeader title="Here you can see all of your stamps" onBack={back} />,
  },
  'main-button-below': {
    do: (
      <Stack align="stretch">
        <PageHeader title="Istanbul" onBack={back} />
        <Button fullWidth>Start</Button>
      </Stack>
    ),
    dont: <PageHeader title="Istanbul" onBack={back} action={<Button>Start</Button>} />,
  },
} satisfies RuleExamples;
