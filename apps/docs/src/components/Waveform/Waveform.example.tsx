import { Stack, Text, Waveform, useSpeech, type CreateSpeech } from '@tofygo/ui';

export default function Example({ createSpeech }: { createSpeech: CreateSpeech }) {
  const speech = useSpeech({ createSpeech });
  const listening = speech.phase === 'listening';
  return (
    <Stack gap="xs" align="center">
      <Waveform state={listening ? 'listening' : 'idle'} level={speech.level} size="lg" />
      <Text strong>{listening ? 'I’m listening.' : 'Ready when you are.'}</Text>
    </Stack>
  );
}
