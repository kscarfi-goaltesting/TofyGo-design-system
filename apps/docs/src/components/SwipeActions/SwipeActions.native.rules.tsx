import { EditIcon, PrinterIcon, TrashIcon } from '@tofygo/icons';
import { Button, List, ListItem, Stack, SwipeActions, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const go = () => {};
const print = { id: 'print', label: 'Print', icon: PrinterIcon, onPress: go };
const rename = { id: 'rename', label: 'Rename', icon: EditIcon, onPress: go };
const remove = { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'critical', onPress: go } as const;

export default {
  'name-the-row': {
    do: (
      <Stack gap="xs" align="stretch">
        <SwipeActions menuLabel="Actions for Deniz" actions={[print, remove]}>
          <ListItem title="Deniz" onPress={go} />
        </SwipeActions>
        <Text size="helper">“Actions for Deniz, button”</Text>
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="stretch">
        <SwipeActions menuLabel="More" actions={[print, remove]}>
          <ListItem title="Deniz" onPress={go} />
        </SwipeActions>
        <Text size="helper">“More, button”</Text>
      </Stack>
    ),
  },
  'not-the-main-job': {
    do: (
      <Stack align="stretch">
        <SwipeActions menuLabel="Actions for Deniz" actions={[print, remove]}>
          <ListItem title="Deniz" onPress={go} />
        </SwipeActions>
        <Button size="md">New report</Button>
      </Stack>
    ),
    dont: (
      <Stack align="stretch">
        <SwipeActions menuLabel="Actions for Deniz" actions={[{ ...rename, id: 'new', label: 'New report' }, remove]}>
          <ListItem title="Deniz" onPress={go} />
        </SwipeActions>
        <Text size="helper">Swipe to make a new report.</Text>
      </Stack>
    ),
  },
  'same-in-every-row': {
    do: (
      <List label="Reports">
        {['Deniz', 'Ada'].map((name) => (
          <SwipeActions key={name} menuLabel={`Actions for ${name}`} actions={[print, remove]}>
            <ListItem title={name} />
          </SwipeActions>
        ))}
      </List>
    ),
    dont: (
      <List label="Reports">
        <SwipeActions menuLabel="Actions for Deniz" actions={[print, remove]}>
          <ListItem title="Deniz" />
        </SwipeActions>
        <ListItem title="Ada" />
      </List>
    ),
  },
} satisfies RuleExamples;
