import { Grid, MemoryTile, Stack } from '@tofygo/ui';
import type { MemoryCardStatus } from '@tofygo/core';
import type { WordName } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const tile = (index: number, status: MemoryCardStatus, text: string, word?: WordName) => <MemoryTile key={index} text={text} word={word} position={`Card ${index} of 4`} status={status} onPress={() => {}} />;

export default {
  'word-and-art': {
    do: (
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        {tile(1, 'flipped', 'key', 'key')}
        {tile(2, 'flipped', 'key')}
      </Grid>
    ),
    dont: (
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        {tile(1, 'flipped', 'key', 'key')}
        {tile(2, 'flipped', 'key', 'key')}
      </Grid>
    ),
  },
  'stay-open': {
    do: (
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        {tile(1, 'matched', 'tea', 'tea')}
        {tile(2, 'matched', 'tea')}
      </Grid>
    ),
    dont: (
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        {tile(1, 'hidden', 'tea', 'tea')}
        {tile(2, 'hidden', 'tea')}
      </Grid>
    ),
  },
  'few': {
    do: (
      <Grid itemWidth="xs" maxColumns={2} gap="sm">
        {tile(1, 'hidden', 'hat')}
        {tile(2, 'flipped', 'hat', 'hat')}
        {tile(3, 'hidden', 'key')}
        {tile(4, 'hidden', 'key')}
      </Grid>
    ),
    dont: (
      <Stack direction="horizontal" gap="none">
        {tile(1, 'hidden', 'hat')}
        {tile(2, 'flipped', 'hat', 'hat')}
        {tile(3, 'hidden', 'key')}
        {tile(4, 'hidden', 'key')}
      </Stack>
    ),
  },
} satisfies RuleExamples;
