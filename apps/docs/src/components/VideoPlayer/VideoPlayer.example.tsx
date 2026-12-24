import { useState } from 'react';
import { Button, Stack, VideoPlayer } from '@tofygo/ui';

const captions = [
  { source: '/videos/ants.en.vtt', lang: 'en', label: 'English' },
  { source: '/videos/ants.tr.vtt', lang: 'tr', label: 'Türkçe' },
] as const;

export default function Example({ onNext }: { onNext?: () => void }) {
  const [watched, setWatched] = useState(false);
  return (
    <Stack gap="md" align="stretch">
      <VideoPlayer title="How do ants carry food?" source="/videos/ants.mp4" poster="/videos/ants.webp" captions={captions} onEnd={() => setWatched(true)} />
      <Button onPress={onNext} variant={watched ? 'primary' : 'secondary'}>
        {watched ? 'Continue' : 'Skip the video'}
      </Button>
    </Stack>
  );
}
