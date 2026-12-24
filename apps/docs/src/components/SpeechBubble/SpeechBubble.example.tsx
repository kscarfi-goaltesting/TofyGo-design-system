import { Button, SpeechBubble, Stack, TofyStage } from '@tofygo/ui';

export default function Example({ onStart }: { onStart?: () => void }) {
  return (
    <Stack gap="lg" align="stretch">
      <Stack direction="horizontal" gap="none" align="center">
        <TofyStage motion="hello" size="sm" alt="" />
        <SpeechBubble size="lg">Ready for Istanbul?</SpeechBubble>
      </Stack>
      <Button onPress={onStart}>Continue</Button>
    </Stack>
  );
}
