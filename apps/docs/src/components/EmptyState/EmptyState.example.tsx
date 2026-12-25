import { PassportIcon } from '@ds/icons';
import { Button, EmptyState, Surface } from '@ds/ui';

export default function Example({ onPickCity }: { onPickCity?: () => void }) {
  return (
    <Surface tone="record" emblem="bottom-right" rounded>
      <EmptyState size="lg" icon={PassportIcon} title="No stamps yet. Where first?" action={<Button onPress={onPickCity}>Pick a city</Button>} />
    </Surface>
  );
}
