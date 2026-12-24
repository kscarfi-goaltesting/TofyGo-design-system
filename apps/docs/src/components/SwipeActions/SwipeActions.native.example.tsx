import { useState } from 'react';
import { PrinterIcon, TrashIcon } from '@tofygo/icons';
import { List, ListItem, SwipeActions } from '@tofygo/ui';

export default function Example() {
  const [names, setNames] = useState(['Deniz', 'Ada', 'Can']);
  return (
    <List label="Reports">
      {names.map((name) => (
        <SwipeActions
          key={name}
          menuLabel={`Actions for ${name}`}
          actions={[
            { id: 'print', label: 'Print', icon: PrinterIcon, onPress: () => {} },
            { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'critical', onPress: () => setNames(names.filter((other) => other !== name)) },
          ]}
        >
          <ListItem title={name} />
        </SwipeActions>
      ))}
    </List>
  );
}
