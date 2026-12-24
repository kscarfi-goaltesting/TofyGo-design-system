import { InboxIcon, PassportIcon } from '@tofygo/icons';
import { IconButton, Indicator, Stack, Text, TofyProvider } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const City = ({ name, fresh }: { name: string; fresh: boolean }) => (
  <Stack direction="horizontal" gap="xs">
    <Indicator label="New" size="sm" visible={fresh} />
    <Text>{name}</Text>
  </Stack>
);

export default {
  'visible-edge': {
    do: (
      <Indicator label="New stamp">
        <IconButton icon={PassportIcon} label="Passport" variant="secondary" />
      </Indicator>
    ),
    dont: (
      <Indicator label="New stamp">
        <IconButton icon={PassportIcon} label="Passport" />
      </Indicator>
    ),
  },
  'no-number': {
    do: (
      <Indicator label="New message">
        <IconButton icon={InboxIcon} label="Inbox" variant="secondary" size="lg" />
      </Indicator>
    ),
    // Çocuk ekranında sayı hiç çizilmez; yanlışı göstermek için yetişkin kapsamı açılır.
    dont: (
      <TofyProvider audience="adult">
        <Indicator label="New messages" count={12}>
          <IconButton icon={InboxIcon} label="Inbox" variant="secondary" size="lg" />
        </Indicator>
      </TofyProvider>
    ),
  },
  'few-dots': {
    do: (
      <Stack gap="xs">
        <City name="Lisbon" fresh />
        <City name="Istanbul" fresh={false} />
        <City name="Tokyo" fresh={false} />
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <City name="Lisbon" fresh />
        <City name="Istanbul" fresh />
        <City name="Tokyo" fresh />
      </Stack>
    ),
  },
} satisfies RuleExamples;
