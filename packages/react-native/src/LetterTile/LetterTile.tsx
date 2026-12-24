import { LetterTileTexts, useMessages, type LetterTileProps as CoreLetterTileProps } from '@tofygo/core';
import { LetterBox } from '../internal/letter.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface LetterTileProps extends CoreLetterTileProps, NativeProps {}

export function LetterTile({ letter, status = 'idle', position, ...rest }: LetterTileProps) {
  const messages = useMessages(LetterTileTexts);
  const state = status === 'idle' || status === 'disabled' ? undefined : messages[status];
  return <LetterBox {...rest} letter={letter} status={status} name={[messages.letter(letter), position, state].filter(Boolean).join(', ')} />;
}
