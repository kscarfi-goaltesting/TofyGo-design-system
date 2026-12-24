import { useState } from 'react';
import { CopyIcon, PinIcon, ShareIcon, TrashIcon } from '@tofygo/icons';
import { Toolbar } from '@tofygo/ui';

export default function Example() {
  const [pinned, setPinned] = useState(false);
  return (
    <Toolbar
      label="Lesson actions"
      items={[
        { id: 'pin', label: 'Pin', icon: PinIcon, selected: pinned, onPress: () => setPinned(!pinned) },
        { id: 'copy', label: 'Make a copy', icon: CopyIcon, onPress: () => {} },
        { id: 'share', label: 'Share', icon: ShareIcon, onPress: () => {} },
        { type: 'separator', id: 'line' },
        { id: 'delete', label: 'Delete', icon: TrashIcon, onPress: () => {} },
      ]}
    />
  );
}
