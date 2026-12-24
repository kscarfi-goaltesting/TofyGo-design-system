import { useEffect, useEffectEvent, useLayoutEffect, useReducer, useRef, type KeyboardEvent, type Ref } from 'react';
import { realLimit, useControllableState } from '@tofygo/core';
import { useTofy } from '../TofyProvider/context.ts';
import { useDisabled } from './disabled.ts';
import { listenAll } from './interrupt.ts';
import { useMergedRef } from './refs.ts';
import type { WebFieldProps } from './web-props.ts';

/**
 * Alanın forma bağı. Dönen `ref` girişe ya da girişin içinde durduğu köke verilir.
 * Form sıfırlanınca `reset` çağrılır; `problem` doluysa tarayıcı o cümleyi gösterir ve formu göndermez.
 */
export function useFormField<T extends HTMLElement>(reset: () => void, refs: (Ref<T> | undefined)[], problem?: string): (node: T | null) => void {
  const root = useRef<T>(null);
  const [, redraw] = useReducer((count: number) => count + 1, 0);
  const listen = useEffectEvent((event: Event) => {
    const at = root.current;
    const control = (at && !('form' in at) ? at.querySelector('input') : at) as HTMLInputElement | null;
    if (control?.form !== event.target) return;
    // Tarayıcı girişleri olaydan sonra sıfırlar. İş ondan sonra yapılır ve değer değişmese de yeniden çizilir: ekranla form ayrışmaz.
    setTimeout(() => {
      if (event.defaultPrevented) return;
      reset();
      redraw();
    });
  });
  useEffect(() => {
    // Forma değil belgeye bağlanır: alan sonradan başka bir forma geçebilir.
    document.addEventListener('reset', listen);
    return () => document.removeEventListener('reset', listen);
  }, []);
  useLayoutEffect(() => {
    if (problem !== undefined) (root.current as unknown as HTMLInputElement).setCustomValidity(problem);
  }, [problem]);
  return useMergedRef(root, ...refs);
}

/**
 * Alandan çıkınca gelen cümle altındakileri aşağı iter. Kişi alandan bir butona basarak çıktıysa
 * buton parmağının altından kaçar ve basış sayılmaz. Verilen iş basış bitince yapılır; klavyede hemen.
 */
export function useAfterPress(): (work: () => void) => void {
  const isDown = useRef(false);
  const waiting = useRef<(() => void)[]>([]);
  useEffect(() => {
    let run: ReturnType<typeof setTimeout> | undefined;
    const stop = listenAll(['pointerdown', 'pointerup', 'pointercancel'], (event) => {
      isDown.current = event.type === 'pointerdown';
      // Tıklama olayı parmak kalktıktan sonra gelir.
      if (!isDown.current) run = setTimeout(() => waiting.current.splice(0).forEach((work) => work()));
    });
    return () => {
      clearTimeout(run);
      stop();
    };
  }, []);
  return (work) => {
    if (isDown.current) waiting.current.push(work);
    else work();
  };
}

export interface TextEntryOptions extends WebFieldProps {
  value?: string | undefined;
  defaultValue: string;
  onChange?: ((value: string) => void) | undefined;
  onBlur?: ((value: string) => void) | undefined;
  onSubmit?: ((value: string) => void) | undefined;
  placeholder?: string | undefined;
  maxLength?: number | undefined;
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
  lang?: string | undefined;
  testID?: string | undefined;
}

/** Yazı alanlarının ortak yanı: değer, kalan harf, form bağı ve girişe verilen prop'lar. */
export function useTextEntry<T extends HTMLElement>({ value, defaultValue, onChange, onBlur, onSubmit, placeholder, maxLength: most, disabled: off, readOnly, lang, name, form, required, testID }: TextEntryOptions, refs: (Ref<T> | undefined)[]) {
  const { audience } = useTofy();
  const disabled = useDisabled(off);
  const maxLength = realLimit(most);
  const afterPress = useAfterPress();
  const [text, setText, reset] = useControllableState({ value, defaultValue, onChange });
  return {
    text,
    setText,
    disabled,
    /** Yazılabilecek harf. Sınır yoksa `undefined`. */
    left: maxLength && Math.max(0, maxLength - text.length),
    props: {
      ref: useFormField(reset, refs),
      className: 'tg-field__control',
      value: text,
      onChange: (event: { target: { value: string } }) => setText(event.target.value),
      onBlur: () => onBlur && afterPress(() => onBlur(text)),
      onKeyDown: (event: KeyboardEvent) => {
        // Harf birleştiren klavyede (IME) Enter kelimeyi onaylar, formu göndermez.
        if (event.key === 'Enter' && !event.nativeEvent.isComposing) onSubmit?.(text);
      },
      enterKeyHint: onSubmit && ('done' as const),
      // Çocuk ekranında tarayıcı eski yanıtları önermesin.
      autoComplete: audience === 'child' ? 'off' : undefined,
      placeholder,
      maxLength,
      disabled,
      readOnly,
      lang,
      name,
      form,
      required,
      'data-testid': testID,
    },
  };
}
