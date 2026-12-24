import { LetterTileTexts, useMessages, type LetterTileProps as CoreLetterTileProps } from '@tofygo/core';
import { LetterBox } from '../internal/letter.tsx';
import { withWord } from '../internal/spoken.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface LetterTileProps extends CoreLetterTileProps, WebProps {}

export function LetterTile({ letter, status = 'idle', position, ...rest }: LetterTileProps) {
  const messages = useMessages(LetterTileTexts);
  const state = status === 'idle' || status === 'disabled' ? undefined : messages[status];
  return <LetterBox {...rest} letter={letter} status={status} name={withWord((text) => [messages.letter(text), position, state].filter(Boolean).join(', '), letter)} />;
}
