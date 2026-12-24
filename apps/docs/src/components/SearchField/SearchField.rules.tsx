import { SearchField, Spinner, Stack, Text, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const words = ['bridge', 'bread'].map((word) => <Text key={word}>{word}</Text>);

export default {
  'say-what': {
    do: <SearchField label="Search words" />,
    dont: <SearchField label="Search" />,
  },
  'next-step': {
    do: <SearchField label="Search words" defaultValue="brdige" resultCount={0} />,
    dont: <SearchField label="Search words" defaultValue="brdige" resultCount={0} emptyMessage="No results." />,
  },
  'search-to-find': {
    do: <TextField label="Class name" defaultValue="Blue Whales" />,
    dont: <SearchField label="Class name" defaultValue="Blue Whales" />,
  },
  'calm-loading': {
    do: (
      <Stack gap="sm">
        <SearchField label="Search words" defaultValue="br" loading />
        {words}
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <SearchField label="Search words" defaultValue="br" />
        <Spinner delayed={false} />
      </Stack>
    ),
  },
} satisfies RuleExamples;
