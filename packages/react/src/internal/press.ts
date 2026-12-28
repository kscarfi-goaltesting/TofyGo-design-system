import { useState, type FocusEvent, type KeyboardEvent, type MouseEvent, type Ref } from 'react';
import { useMoment, type MomentName } from '@ds/core';
import { chain } from './chain.ts';
import { useMergedRef } from './refs.ts';
import { useTrigger } from './trigger.tsx';

export interface PressOptions<T extends HTMLElement> {
  onPress?: (() => void) | undefined;
  /** Kapalıyken ya da iş sürerken `true`: odak kalır, dokunuş sayılmaz. */
  inactive?: boolean | undefined;
  /** Dokunulunca istenen an. Sonucu olan dokunuşta `null`: an sonucundur, dokunuş araya girmez. */
  moment?: MomentName | null | undefined;
  ref?: Ref<T> | undefined;
  id?: string | undefined;
}

const mark = (event: { currentTarget: HTMLElement }, pressed: boolean) =>
  event.currentTarget.closest('.ds-press')?.toggleAttribute('data-pressed', pressed);

/**
 * Basılan her öğenin olayları. `ds-press` sınıfıyla birlikte kullanılır.
 * Tarayıcı Boşluk'ta `:active` verir, Enter'da vermez; klavyede de aynı his olsun diye Enter burada işaretlenir.
 * Öğe bir Popover ya da menünün içindeyse onun tetikleyicisi olur.
 */
export function usePress<T extends HTMLElement = HTMLButtonElement>({ onPress, inactive = false, moment: name = 'tap', ref, id }: PressOptions<T>) {
  const moment = useMoment();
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
        // Ekrandan giden parça da basılmaz: tarayıcı odağı bir sonraki karede bırakır, arada gelen ikinci Enter işi yinelerdi.
        // `inert`e bakılmaz: belge ve uygulama, dokunulmaz bir örneğin butonuna kendisi basabilir.
        if (inactive || event.currentTarget.closest('[data-phase=closing], [data-leaving]')) {
          event.preventDefault();
          return;
        }
        setPresses((count) => count + 1);
        if (name) moment(name);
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
