import { useState } from 'react';
import { ChevronDownIcon, EditIcon, SendIcon, TrashIcon } from '@ds/icons';
import { Button, DropdownMenu, Stack, Text } from '@ds/ui';

export default function Example() {
  const [last, setLast] = useState('Nothing yet');
  const [names, setNames] = useState(true);
  return (
    <Stack gap="sm" align="start">
      <DropdownMenu
        label="Report actions"
        trigger={
          <Button variant="secondary" icon={ChevronDownIcon} iconPosition="end">
            Report
          </Button>
        }
        items={[
          { id: 'rename', label: 'Rename', icon: EditIcon, onPress: () => setLast('Rename') },
          { id: 'send', label: 'Send to parents', icon: SendIcon, onPress: () => setLast('Send to parents') },
          { id: 'names', label: 'Show names', selected: names, onPress: () => setNames(!names) },
          { id: 'delete', label: 'Delete this report', icon: TrashIcon, tone: 'danger', onPress: () => setLast('Delete this report') },
        ]}
      />
      <Text tone="soft">Last action: {last}</Text>
    </Stack>
  );
}
