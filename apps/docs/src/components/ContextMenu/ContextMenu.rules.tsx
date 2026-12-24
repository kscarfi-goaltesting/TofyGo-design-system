import type { MenuEntry } from '@tofygo/core';
import { ClassIcon, EditIcon, MoreVerticalIcon, SendIcon, TrashIcon } from '@tofygo/icons';
import { Card, ContextMenu, DropdownMenu, IconButton, ListItem, OverlayPreview, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const onPress = () => {};
const rename: MenuEntry = { id: 'rename', label: 'Rename', icon: EditIcon, onPress };
const send: MenuEntry = { id: 'send', label: 'Send report', icon: SendIcon, onPress };
const remove: MenuEntry = { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'critical', onPress };
const row = (name: string, label: string, note: string) => (
  <Stack key={name} gap="none">
    <ContextMenu label={label} items={[rename, remove]}>
      <ListItem title={name} icon={ClassIcon} onPress={onPress} />
    </ContextMenu>
    <Text size="helper" tone="soft">
      {note}
    </Text>
  </Stack>
);
const open = (name: string, items: MenuEntry[]) => (
  <Stack key={name} gap="none">
    <DropdownMenu open size="sm" label={`More for ${name}`} items={items} trigger={<IconButton icon={MoreVerticalIcon} label={`More for ${name}`} />} />
  </Stack>
);

export default {
  'name-it': {
    do: (
      <Card>
        {row('Class 4A', 'More for Class 4A', 'More for Class 4A, button')}
        {row('Class 4B', 'More for Class 4B', 'More for Class 4B, button')}
      </Card>
    ),
    dont: (
      <Card>
        {row('Class 4A', 'More', 'More, button')}
        {row('Class 4B', 'More', 'More, button')}
      </Card>
    ),
  },
  'main-visible': {
    do: (
      <Card>
        <ContextMenu label="More for Class 4B" items={[rename, remove]}>
          <ListItem title="Class 4B" icon={ClassIcon} onPress={onPress} />
        </ContextMenu>
      </Card>
    ),
    dont: (
      <Card>
        <ContextMenu label="More for Class 4B" items={[{ id: 'open', label: 'Open', onPress }, rename, remove]}>
          <ListItem title="Class 4B" icon={ClassIcon} />
        </ContextMenu>
      </Card>
    ),
  },
  'same-order': {
    do: (
      <OverlayPreview>
        <Stack gap="sm">
          {open('Class 4A', [rename, send, remove])}
          {open('Class 4B', [rename, send, remove])}
        </Stack>
      </OverlayPreview>
    ),
    dont: (
      <OverlayPreview>
        <Stack gap="sm">
          {open('Class 4A', [rename, send, remove])}
          {open('Class 4B', [send, rename, remove])}
        </Stack>
      </OverlayPreview>
    ),
  },
} satisfies RuleExamples;
