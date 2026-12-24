import { useState } from 'react';
import { ClassIcon, EditIcon, TrashIcon } from '@tofygo/icons';
import { Card, ContextMenu, List, ListItem, Text } from '@tofygo/ui';

export default function Example() {
  const [classes, setClasses] = useState(['Class 4A', 'Class 4B', 'Class 5A']);
  const [last, setLast] = useState('');
  return (
    <Card>
      <List label="Classes" divided>
        {classes.map((name) => (
          <ContextMenu
            key={name}
            label={`More for ${name}`}
            items={[
              { id: 'rename', label: 'Rename', icon: EditIcon, onPress: () => setLast(`Rename ${name}`) },
              { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'critical', onPress: () => setClasses(classes.filter((other) => other !== name)) },
            ]}
          >
            <ListItem title={name} icon={ClassIcon} onPress={() => setLast(`Open ${name}`)} />
          </ContextMenu>
        ))}
      </List>
      {last !== '' && <Text tone="soft">{last}</Text>}
    </Card>
  );
}
