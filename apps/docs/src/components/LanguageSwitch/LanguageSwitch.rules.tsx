import { LanguageSwitch, Select, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const two = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
];
const still = () => {};

export default {
  'own-name': {
    do: <LanguageSwitch languages={two} value="en" onChange={still} />,
    dont: <LanguageSwitch languages={[two[0]!, { code: 'tr', name: 'Turkish' }]} value="en" onChange={still} />,
  },
  'no-flags': {
    do: <LanguageSwitch languages={two} value="tr" onChange={still} />,
    dont: <LanguageSwitch languages={[{ code: 'en', name: '🇬🇧' }, { code: 'tr', name: '🇹🇷' }]} value="tr" onChange={still} />,
  },
  'app-language': {
    do: <LanguageSwitch label="App language" languages={two} value="en" onChange={still} />,
    dont: (
      <Stack gap="xs">
        <LanguageSwitch label="Language to learn" languages={two} value="en" onChange={still} />
        <Text tone="soft">Your child learns this one.</Text>
      </Stack>
    ),
  },
  'show-two': {
    do: <LanguageSwitch languages={two} value="en" onChange={still} />,
    dont: <Select label="Language" options={two.map(({ code, name }) => ({ value: code, label: name }))} value="en" />,
  },
} satisfies RuleExamples;
