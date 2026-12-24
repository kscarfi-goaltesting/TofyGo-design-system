import { BellIcon, FlashcardsIcon, GlobeIcon, MemoryGameIcon, UserCircleIcon } from '@tofygo/icons';
import { Button, List, ListItem } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const go = () => {};

export default {
  'one-target': {
    do: (
      <List>
        <ListItem title="Memory Game" icon={MemoryGameIcon} onPress={go} />
        <ListItem title="Flashcards" icon={FlashcardsIcon} onPress={go} />
      </List>
    ),
    dont: (
      <List>
        <ListItem title="Memory Game" icon={MemoryGameIcon} trailing={<Button size="sm">Play</Button>} />
        <ListItem title="Flashcards" icon={FlashcardsIcon} trailing={<Button size="sm">Play</Button>} />
      </List>
    ),
  },
  'short-name': {
    do: <ListItem title="Memory Game" description="Find the pairs." icon={MemoryGameIcon} onPress={go} />,
    dont: <ListItem title="Play the Memory Game and find all the pairs" icon={MemoryGameIcon} onPress={go} />,
  },
  'value-at-end': {
    do: (
      <List divided>
        <ListItem title="Language" icon={GlobeIcon} trailing="English" onPress={go} />
        <ListItem title="Reminders" icon={BellIcon} trailing="Off" onPress={go} />
      </List>
    ),
    dont: (
      <List divided>
        <ListItem title="Language" icon={GlobeIcon} trailing="Tap to change" onPress={go} />
        <ListItem title="Reminders" icon={BellIcon} trailing="Tap to change" onPress={go} />
      </List>
    ),
  },
  'no-ranking': {
    do: (
      <List>
        <ListItem title="Student A" description="Finished London, yesterday" icon={UserCircleIcon} />
        <ListItem title="Student B" description="Started Paris, today" icon={UserCircleIcon} />
      </List>
    ),
    dont: (
      <List>
        <ListItem title="1. Student B" description="320 points" icon={UserCircleIcon} />
        <ListItem title="2. Student A" description="180 points" icon={UserCircleIcon} />
      </List>
    ),
  },
} satisfies RuleExamples;
