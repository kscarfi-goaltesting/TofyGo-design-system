import { useState, type FocusEvent, type KeyboardEvent, type MouseEvent, type Ref } from 'react';
import type { HapticName, SoundName } from '@tofygo/core';
import { useEffects } from '../TofyProvider/context.ts';
import { chain } from './chain.ts';
import { useMergedRef } from './refs.ts';
import { useTrigger } from './trigger.tsx';

export interface PressOptions<T extends HTMLElement> {
  onPress?: (() => void) | undefined;
  /** Kapalıyken ya da iş sürerken `true`: odak kalır, dokunuş sayılmaz. */
  inactive?: boolean | undefined;
  sound?: SoundName | null | undefined;
  haptic?: HapticName | null | undefined;
  ref?: Ref<T> | undefined;
  id?: string | undefined;
}

const mark = (event: { currentTarget: HTMLElement }, pressed: boolean) =>
  event.currentTarget.closest('.tg-press')?.toggleAttribute('data-pressed', pressed);

/**
 * Basılan her öğenin olayları. `tg-press` sınıfıyla birlikte kullanılır.
 * Tarayıcı Boşluk'ta `:active` verir, Enter'da vermez; klavyede de aynı his olsun diye Enter burada işaretlenir.
 * Öğe bir Popover ya da menünün içindeyse onun tetikleyicisi olur.
 */
export function usePress<T extends HTMLElement = HTMLButtonElement>({ onPress, inactive = false, sound = 'tap', haptic = 'tap', ref, id }: PressOptions<T>) {
  const effects = useEffects();
  const trigger = useTrigger();
  const [presses, setPresses] = useState(0);
  const { onKeyDown, onBlur, ...rest } = trigger?.props ?? {};
  return {
    /** Kaç kez basıldı. İkonun kendi hareketi bununla bir kez oynar. */
    presses,
    props: {
      ...rest,
      ref: useMergedRef<T>(ref, trigger?.ref as Ref<T> | undefined),
      id: id ?? rest.id,
      onClick: (event: MouseEvent<HTMLElement>) => {
        if (inactive) {
          event.preventDefault();
          return;
        }
        setPresses((count) => count + 1);
        if (sound) effects.sound(sound);
        if (haptic) effects.haptic(haptic);
        trigger?.onPress?.();
        onPress?.();
      },
      onKeyDown: chain((event: KeyboardEvent<HTMLElement>) => {
        if (event.key !== 'Enter') return;
        // Basılı tutulan Enter tek basıştır. Tekrarı, odağın yeni geldiği butona da basar, geri bildirim okunmadan kapanırdı.
        if (event.repeat) event.preventDefault();
        else if (!inactive) mark(event, true);
      }, onKeyDown),
      onKeyUp: (event: KeyboardEvent<HTMLElement>) => mark(event, false),
      onBlur: chain((event: FocusEvent<HTMLElement>) => {
        mark(event, false);
      }, onBlur),
    },
  };
}
