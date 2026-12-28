import { AudioButton, SpeakButton, Stack, Text, useAudio, useSpeech, type AudioSource, type CreateSpeech } from '@ds/ui';

export interface SayItProps {
  /** Söylenecek kelimenin sesi. Duyulmayınca buton onu yeniden çalar, ikincide yavaş. */
  audio?: AudioSource;
  /** Mikrofonu dinleyen parça. İzni o ister. */
  createSpeech: CreateSpeech;
  onHeard?: (text: string) => void;
  /** Konuşmadan devam eden yol. */
  onSkip?: () => void;
}

/** Dinle, sonra söyle. Yardımın basamakları `misses` ile kendiliğinden artar. */
export default function Example({ audio = '/words/umbrella.mp3', createSpeech, onHeard, onSkip }: SayItProps) {
  const sample = useAudio(audio);
  const speech = useSpeech({ createSpeech, onHeard });
  return (
    <Stack gap="lg" align="center">
      <Stack direction="horizontal" gap="sm" align="center">
        <AudioButton text="umbrella" source={sample} />
        <Text size="question">umbrella</Text>
      </Stack>
      <SpeakButton
        text="umbrella"
        parts={['um', 'brel', 'la']}
        phase={speech.phase}
        misses={speech.misses}
        level={speech.level}
        onSample={sample.replay}
        onStart={speech.start}
        onStop={speech.stop}
        onSkip={onSkip}
      />
    </Stack>
  );
}
