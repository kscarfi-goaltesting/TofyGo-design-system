import { FlashcardsIcon, HiddenObjectsIcon, MemoryGameIcon, SpellSprintIcon } from '@tofygo/icons';
import { GameCard, Grid } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'when-not-locked': {
    do: <GameCard title="Spell Sprint" description="Opens on Friday." icon={SpellSprintIcon} />,
    dont: <GameCard title="Spell Sprint" description="Closed" icon={SpellSprintIcon} />,
  },
  'color-is-decor': {
    do: (
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        <GameCard title="Flashcards" icon={FlashcardsIcon} color={1} done onPress={() => {}} />
        <GameCard title="Memory Game" icon={MemoryGameIcon} color={2} onPress={() => {}} />
      </Grid>
    ),
    dont: (
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        <GameCard title="Flashcards" icon={FlashcardsIcon} color={2} onPress={() => {}} />
        <GameCard title="Memory Game" icon={MemoryGameIcon} color={1} onPress={() => {}} />
      </Grid>
    ),
  },
  'short': {
    do: <GameCard title="Hidden Objects" description="Look for hidden things." icon={HiddenObjectsIcon} color={3} onPress={() => {}} />,
    dont: <GameCard title="Hidden Objects" description="Look at the picture. Find six things. Touch each one. Ask for a hint when you need it." icon={HiddenObjectsIcon} color={3} onPress={() => {}} />,
  },
} satisfies RuleExamples;
