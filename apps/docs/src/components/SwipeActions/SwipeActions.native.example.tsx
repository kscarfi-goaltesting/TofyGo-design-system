import { useState } from 'react';
import { PrinterIcon, TrashIcon } from '@ds/icons';
import { List, ListItem, SwipeActions, ToastProvider, useToast } from '@ds/ui';

function Reports() {
  const toast = useToast();
  const [names, setNames] = useState(['Deniz', 'Ada', 'Can']);

  // Rapor geri gelebilir: sormadan silinir, haber geri getirmeyi sunar.
  const remove = (name: string) => {
    setNames(names.filter((other) => other !== name));
    toast.show({ title: `The report for ${name} is deleted`, action: { label: 'Bring it back', onPress: () => setNames(names) } });
  };

  return (
    <List label="Reports">
      {names.map((name) => (
        <SwipeActions
          key={name}
          menuLabel={`Actions for ${name}`}
          actions={[
            { id: 'print', label: 'Print', icon: PrinterIcon, onPress: () => {} },
            { id: 'delete', label: 'Delete report', icon: TrashIcon, tone: 'danger', onPress: () => remove(name) },
          ]}
        >
          <ListItem title={name} />
        </SwipeActions>
      ))}
    </List>
  );
}

// ToastProvider uygulamanın kökünde, AppProvider'ın içinde bir kez durur.
export default function Example() {
  return (
    <ToastProvider>
      <Reports />
    </ToastProvider>
  );
}
