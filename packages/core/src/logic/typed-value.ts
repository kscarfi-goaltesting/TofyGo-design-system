import { useState } from 'react';
import type { FieldProps, FieldStatus } from '../components/shared.ts';
import { useControllableState } from './controllable.ts';
import { useFormProblem } from './form.ts';

/** `useTypedValue` ayarları. */
export interface TypedValueOptions {
  /** Formdaki adı: yazılan okunamazken form gönderilmez. */
  name?: string | undefined;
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
  /** Okunamayan yazının sonucu: yetişkinde `danger`, çocukta `not-yet`. */
  wrong: FieldStatus;
  /** Cümlenin ne zaman çıkacağı. Verilmezse hemen. */
  say?: ((show: () => void) => void) | undefined;
}

/**
 * Elle yazılan tarih ve saat. Yazarken susar; alandan çıkınca ya da Enter'da okur.
 * Okunamayan yazı silinmez: yerinde kalır, altında ne yapılacağı yazar ve değer boşalır, form eskisini göndermez.
 */
export function useTypedValue({ name, value, defaultValue, onChange, read, write, refuse, invalid, wrong, say = (show) => show() }: TypedValueOptions) {
  const [held, setHeld, resetHeld] = useControllableState<string | null>({ value, defaultValue: defaultValue ?? null, onChange });
  const [expected, setExpected] = useState(held);
  const [draft, setDraft] = useState<string | null>(null);
  const [problem, setProblem] = useState<{ draft: string; said: string; shown: boolean }>();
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
  const own = problem?.draft === draft ? problem : undefined;
  useFormProblem(name, own?.said);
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
      setProblem({ draft, said: refused, shown: false });
      say(() => setProblem({ draft, said: refused, shown: true }));
    },
    choose: (next: string | null) => settle(next, null),
    /** İlk değere döner, yarım kalan yazı silinir. */
    reset: () => {
      setDraft(null);
      resetHeld();
    },
    /** Yazılanın neden olmadığı. Cümle ekrana gelmeden de bellidir: form bu sırada gönderilmez. */
    problem: own?.said,
    /** Alanın söyledikleri: yazılan okunamadıysa uygulamanın cümlesinin yerine bizimki geçer. */
    result: (field: Pick<FieldProps, 'status' | 'message'>): Pick<FieldProps, 'status' | 'message'> => (own?.shown ? { status: wrong, message: own.said } : { status: field.status, message: field.message }),
  };
}
