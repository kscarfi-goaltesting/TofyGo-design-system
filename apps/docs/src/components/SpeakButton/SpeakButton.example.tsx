import { SpeakButton, Stack, Text, useSpeech, type CreateSpeech } from '@tofygo/ui';

/** `createSpeech` mikrofonu dinleyen parçadır; izni o ister. `onSkip` konuşmadan devam eden yoldur. */
export default function Example({ createSpeech, onHeard, onSkip }: { createSpeech: CreateSpeech; onHeard?: (text: string) => void; onSkip?: () => void }) {
  const speech = useSpeech({ createSpeech, onHeard });
  return (
    <Stack gap="md" align="center">
      <Text size="question">I like cats.</Text>
      <SpeakButton text="I like cats." phase={speech.phase} level={speech.level} onStart={speech.start} onStop={speech.stop} onSkip={onSkip} />
    </Stack>
  );
}
