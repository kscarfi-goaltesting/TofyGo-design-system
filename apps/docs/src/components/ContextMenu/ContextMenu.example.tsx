import { useState } from 'react';
import { ClassIcon, EditIcon, TrashIcon } from '@ds/icons';
import { AlertDialog, Card, ContextMenu, List, ListItem, Text } from '@ds/ui';

export default function Example() {
  const [classes, setClasses] = useState(['Class 4A', 'Class 4B', 'Class 5A']);
  const [last, setLast] = useState('');
  // Silinen sınıf geri gelmez: menüdeki iş önce sorar.
  const [leaving, setLeaving] = useState('');
  const [asking, setAsking] = useState(false);
  return (
    <Card>
      <List label="Classes" divided>
        {classes.map((name) => (
          <ContextMenu
            key={name}
            label={`More for ${name}`}
            items={[
              { id: 'rename', label: 'Rename', icon: EditIcon, onPress: () => setLast(`Rename ${name}`) },
              { id: 'delete', label: 'Delete class', icon: TrashIcon, tone: 'danger', onPress: () => (setLeaving(name), setAsking(true)) },
            ]}
          >
            <ListItem title={name} icon={ClassIcon} onPress={() => setLast(`Open ${name}`)} />
          </ContextMenu>
        ))}
      </List>
      {last !== '' && <Text tone="soft">{last}</Text>}
      <AlertDialog
        open={asking}
        onOpenChange={setAsking}
        title={`Delete ${leaving}?`}
        description="Its reports are deleted too. This cannot be undone."
        confirmLabel="Delete class"
        cancelLabel="Keep class"
        onConfirm={() => setClasses(classes.filter((name) => name !== leaving))}
      />
    </Card>
  );
}
