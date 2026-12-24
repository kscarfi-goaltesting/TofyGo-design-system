import { StarIcon } from '@tofygo/icons';
import { Icon, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

/** Görünmeyeni göstermek için: ekran okuyucunun duyduğu cümle altta yazılıdır. */
const Heard = ({ children }: { children: string }) => (
  <Text size="helper" tone="soft">
    {`Heard: ${children}`}
  </Text>
);
const stars = (
  <Stack direction="horizontal" gap="xs">
    <Icon icon={StarIcon} tone="primary" />
    <Icon icon={StarIcon} tone="primary" />
    <Icon icon={StarIcon} tone="primary" />
  </Stack>
);

export default {
  'same-news': {
    do: (
      <Stack gap="xs">
        {stars}
        <Heard>3 stars</Heard>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        {stars}
        <Heard>3 stars. A new city is open.</Heard>
      </Stack>
    ),
  },
  'no-repeat': {
    do: (
      <Stack gap="xs">
        <Text>3 stars</Text>
        <Heard>3 stars</Heard>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Text>3 stars</Text>
        <Heard>3 stars, 3 stars</Heard>
      </Stack>
    ),
  },
  'no-hint': {
    do: (
      <Stack gap="xs">
        {stars}
        <Heard>3 stars</Heard>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        {stars}
        <Heard>3 stars. To go on, double tap the button below.</Heard>
      </Stack>
    ),
  },
} satisfies RuleExamples;
