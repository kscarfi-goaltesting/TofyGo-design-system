import { StarIcon } from '@tofygo/icons';
import { Icon, Stack, VisuallyHidden } from '@tofygo/ui';

export default function Example({ stars = 3 }: { stars?: number }) {
  return (
    <Stack direction="horizontal" gap="xs">
      {Array.from({ length: stars }, (_, index) => (
        <Icon key={index} icon={StarIcon} tone="primary" />
      ))}
      <VisuallyHidden>{`${stars} stars`}</VisuallyHidden>
    </Stack>
  );
}
