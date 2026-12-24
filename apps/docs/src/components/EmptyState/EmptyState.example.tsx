import { PassportIcon } from '@tofygo/icons';
import { Button, EmptyState, Surface } from '@tofygo/ui';

export default function Example({ onPickCity }: { onPickCity?: () => void }) {
  return (
    <Surface tone="paper" paw="bottom-right" rounded>
      <EmptyState size="lg" icon={PassportIcon} title="No stamps yet. Where first?" action={<Button onPress={onPickCity}>Pick a city</Button>} />
    </Surface>
  );
}
