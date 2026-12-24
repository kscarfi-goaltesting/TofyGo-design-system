import { useLayoutEffect, type RefObject } from 'react';
import type { SoundLevel } from '@tofygo/core';

/** Ses yüksekliğini öğenin `--_level` değişkenine yazar; büyümeyi CSS yapar. */
export function useLevel(element: RefObject<HTMLElement | null>, level: SoundLevel): void {
  useLayoutEffect(() => {
    const show = (value: number) => element.current?.style.setProperty('--_level', String(Math.min(1, Math.max(0, value))));
    if (typeof level === 'number') return show(level);
    show(level.get());
    return level.subscribe(() => show(level.get()));
  }, [element, level]);
}
