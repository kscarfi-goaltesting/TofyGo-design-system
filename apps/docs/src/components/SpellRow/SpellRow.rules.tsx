import { SpellRow, TofyProvider } from '@tofygo/ui';
import { pretendAudio } from '../../media/pretend-audio.ts';
import type { RuleExamples } from '../../doc.ts';

const row = (word: string, tray: string, audio = true) => (
  <TofyProvider createAudio={pretendAudio}>
    <SpellRow word={word} letters={[...tray].map((letter, index) => ({ id: `${letter}-${index}`, letter }))} audio={audio ? `${word}.mp3` : undefined} />
  </TofyProvider>
);

export default {
  'few-extra': { do: row('key', 'yeok'), dont: row('key', 'yeokrast') },
  'known-word': { do: row('tea', 'ate'), dont: row('international', 'nltaeinratino') },
  'let-listen': { do: row('hat', 'tah'), dont: row('hat', 'tah', false) },
} satisfies RuleExamples;
