import { FlashcardsIcon } from '@tofygo/icons';
import { Button, Card, Heading, Icon, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const press = () => undefined;

export default {
  'one-action': {
    do: (
      <Card onPress={press}>
        <Stack gap="xs">
          <Icon icon={FlashcardsIcon} size="md" tone="primary" />
          <Heading level={3}>Flashcards</Heading>
          <Text>Twelve words to turn.</Text>
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="xs">
          <Heading level={3}>Flashcards</Heading>
          <Text>Tap the card or the button.</Text>
          <Button>Play</Button>
        </Stack>
      </Card>
    ),
  },
  'one-sentence': {
    do: (
      <Card>
        <Stack gap="xs">
          <Heading level={3}>London</Heading>
          <Text>Six tasks, one stamp.</Text>
        </Stack>
      </Card>
    ),
    dont: (
      <Card size="md">
        <Text>London is a big city. Here you will learn words about the weather, the bus and the park. When you finish all the tasks you will get the stamp of this city.</Text>
      </Card>
    ),
  },
  'no-card-in-card': {
    do: (
      <Card>
        <Stack gap="sm">
          <Heading level={3}>This week</Heading>
          <Text>Listening, 3 tasks</Text>
          <Text>Speaking, 2 tasks</Text>
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="sm">
          <Heading level={3}>This week</Heading>
          <Card size="md" onPress={press}>
            <Text>Listening, 3 tasks</Text>
          </Card>
          <Card size="md" onPress={press}>
            <Text>Speaking, 2 tasks</Text>
          </Card>
        </Stack>
      </Card>
    ),
  },
} satisfies RuleExamples;
