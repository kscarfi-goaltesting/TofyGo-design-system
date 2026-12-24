import { Stack, VideoPlayer } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';
import { demoCaptions, nativeOnly } from '../../media/demo-video.tsx';
import { pictures, scenes } from '../../media/index.ts';

const base = { source: 'video.mp4', captions: demoCaptions, ...nativeOnly(scenes.istanbul) };

export default {
  'poster-says': {
    do: <VideoPlayer {...base} title="Where do ants live?" poster={pictures.antNest} />,
    dont: <VideoPlayer {...base} title="Where do ants live?" />,
  },
  'one-video': {
    do: <VideoPlayer {...base} title="A morning in Istanbul" poster={scenes.istanbul} />,
    dont: (
      <Stack gap="sm" align="stretch">
        <VideoPlayer {...base} title="A morning in Istanbul" poster={scenes.istanbul} />
        <VideoPlayer {...base} title="A morning in London" poster={scenes.london} />
      </Stack>
    ),
  },
  'title-names': {
    do: <VideoPlayer {...base} title="A morning in London" poster={scenes.london} />,
    dont: <VideoPlayer {...base} title="Video 2" poster={scenes.london} />,
  },
} satisfies RuleExamples;
