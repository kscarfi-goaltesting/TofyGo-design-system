import { BellIcon, InboxIcon, PassportIcon } from '@ds/icons';
import { Button, IconButton, Indicator, Stack, Text, AppProvider } from '@ds/ui';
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
  'by-the-name': {
    do: <City name="My passport" fresh />,
    dont: (
      <Indicator label="New stamp">
        <Button variant="secondary">My passport</Button>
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
      <AppProvider audience="adult">
        <Indicator label="New messages" count={12}>
          <IconButton icon={InboxIcon} label="Inbox" variant="secondary" size="lg" />
        </Indicator>
      </AppProvider>
    ),
  },
  'icon-says-what': {
    do: (
      <Stack direction="horizontal" gap="md">
        <Indicator label="New message" tone="correct">
          <IconButton icon={InboxIcon} label="Inbox" variant="secondary" />
        </Indicator>
        <Indicator label="New reminder" tone="accent">
          <IconButton icon={BellIcon} label="Reminders" variant="secondary" />
        </Indicator>
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="md">
        <Indicator label="New message" tone="correct">
          <IconButton icon={InboxIcon} label="Inbox" variant="secondary" />
        </Indicator>
        <Indicator label="New reminder" tone="accent">
          <IconButton icon={InboxIcon} label="Reminders" variant="secondary" />
        </Indicator>
      </Stack>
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
