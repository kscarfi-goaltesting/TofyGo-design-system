import { useState } from 'react';
import type { FieldProps } from '../components/shared.ts';
import { useControllableState } from './controllable.ts';

/** `useTypedValue` ayarları. */
export interface TypedValueOptions {
  value?: string | null | undefined;
  defaultValue?: string | null | undefined;
  onChange?: ((value: string | null) => void) | undefined;
  /** Yazılanı değere çevirir. Okunamazsa `null`. */
  read: (text: string) => string | null;
  /** Değerin alandaki yazılışı. */
  write: (value: string) => string;
  /** Okunan değer olmuyorsa ne yapılacağını söyleyen cümle. */
  refuse: (value: string) => string | undefined;
  /** Yazı okunamayınca görünen cümle. */
  invalid: string;
  /** Cümlenin ne zaman çıkacağı. Verilmezse hemen. */
  say?: ((show: () => void) => void) | undefined;
}

/**
 * Elle yazılan tarih ve saat. Yazarken susar; alandan çıkınca ya da Enter'da okur.
 * Okunamayan yazı silinmez: yerinde kalır, altında ne yapılacağı yazar ve değer boşalır, form eskisini göndermez.
 */
export function useTypedValue({ value, defaultValue, onChange, read, write, refuse, invalid, say = (show) => show() }: TypedValueOptions) {
  const [held, setHeld] = useControllableState<string | null>({ value, defaultValue: defaultValue ?? null, onChange });
  const [expected, setExpected] = useState(held);
  const [draft, setDraft] = useState<string | null>(null);
  const [problem, setProblem] = useState<{ draft: string; said: string }>();
  const settle = (next: string | null, left: string | null) => {
    setExpected(next);
    setHeld(next);
    setDraft(left);
  };
  // Değer bizden habersiz değişti ya da uygulama yazılanı kabul etmedi: alan değeri gösterir.
  if (expected !== held) {
    setExpected(held);
    setDraft(null);
  }
  // Cümle, söylendiği yazıya aittir: yazı değişince ya da gidince o da gider.
  const said = problem?.draft === draft ? problem?.said : undefined;
  return {
    value: held,
    text: draft ?? (held === null ? '' : write(held)),
    type: (text: string) => {
      setDraft(text);
      setProblem(undefined);
    },
    commit: () => {
      if (draft === null) return;
      if (draft.trim() === '') return settle(null, null);
      const next = read(draft);
      const refused = next === null ? invalid : refuse(next);
      if (!refused) return settle(next, null);
      settle(null, draft);
      say(() => setProblem({ draft, said: refused }));
    },
    choose: (next: string | null) => settle(next, null),
    /** Alanın söyledikleri: yazılan okunamadıysa uygulamanın cümlesinin yerine bizimki geçer. */
    result: (field: Pick<FieldProps, 'status' | 'message'>): Pick<FieldProps, 'status' | 'message'> => (said ? { status: 'not-yet', message: said } : { status: field.status, message: field.message }),
  };
}
