import { AudioButton, Stack, Text } from '@tofygo/ui';

export default function Example({ word = 'umbrella', source = '/words/umbrella.mp3' }: { word?: string; source?: string }) {
  return (
    <Stack gap="sm" align="center">
      <Text size="word">{word}</Text>
      <Stack direction="horizontal" gap="md" align="center">
        <AudioButton text={word} source={source} />
        <AudioButton text={word} source={source} slow />
      </Stack>
    </Stack>
  );
}
