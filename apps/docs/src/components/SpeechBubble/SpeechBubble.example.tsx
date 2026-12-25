import { Button, SpeechBubble, Stack, CharacterStage } from '@ds/ui';

export default function Example({ onStart }: { onStart?: () => void }) {
  return (
    <Stack gap="lg" align="stretch">
      <Stack direction="horizontal" gap="none" align="center">
        <CharacterStage motion="hello" size="sm" alt="" />
        <SpeechBubble size="lg">Ready for Istanbul?</SpeechBubble>
      </Stack>
      <Button onPress={onStart}>Continue</Button>
    </Stack>
  );
}
