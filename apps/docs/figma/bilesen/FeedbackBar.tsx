import { feedbackKinds } from '@ds/core';
import { FeedbackBar, type FeedbackBarProps } from '@ds/react';
import { spec } from '../spec.ts';

export default spec({
  axes: { kind: feedbackKinds, character: [true, false] },
  // Tofy yalnızca bu iki sonuçta gelir.
  only: ({ kind, character }) => character === true || kind === 'correct' || kind === 'not-yet',
  text: { message: 'It says “meow”.' },
  width: { narrow: 390, wide: 1024 },
  draw: ({ kind, message, character }) => <FeedbackBar kind={kind as FeedbackBarProps['kind']} message={message as string} character={character as boolean} onAction={() => {}} />,
});
