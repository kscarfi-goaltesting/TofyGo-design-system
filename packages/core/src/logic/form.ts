import { createContext, useCallback, useContext, useEffect, useEffectEvent, useMemo, useRef, useState } from 'react';
import type { FormPhase } from '../components/Form.ts';
import { isPromise, reportCaught } from './promise.ts';

/** Alanın `name` değerine göre hata cümlesi. Hatası olmayan alan yazılmaz. */
export type FormErrors = Readonly<Record<string, string | undefined>>;

/** Düzeltilecek tek şey: alanın `name` değeri ve altında yazan cümle. */
export interface FormProblem {
  name: string;
  message: string;
  /** Alanın ekrandaki adı. Listede cümlenin önünde durur: iki boş alan aynı cümleyle karışmaz. */
  label?: string | undefined;
  /** Sayfada bu adla bir alan var mı? Form kendisi yazar. Alanı olmayan hatanın satırı basılmaz, yalnızca okunur. */
  hasField?: boolean | undefined;
  /** Düzeldi: satırı listede kalır ve tik alır. Listeden çıkarılsaydı yazılan alan parmağın altında yukarı kayardı. */
  fixed?: boolean | undefined;
}

/** Hata tablosunu listeye çevirir. Sıra tabloda yazılan sıradır. */
export const formProblems = (errors: FormErrors): FormProblem[] => Object.entries(errors).flatMap(([name, message]) => (message ? [{ name, message }] : []));

/** Formdaki alan: odağı alan işlev ve ekrandaki adı. */
interface FormField {
  focus: () => void;
  label: string | undefined;
}

/** Formun içindekilere verdikleri. */
export interface FormScope {
  errors: FormErrors;
  /** Kayıt sürüyor: gönderen buton bekler. */
  saving: boolean;
  submit: () => void;
  /** Alan kendini tanıtır; hata olunca odak buradan taşınır. Dönen işlev kaydı siler. */
  register: (name: string, focus: () => void, label?: string) => () => void;
  /** Alan kendi bulduğu hatayı bildirir: yarım yazılmış tarihle form gönderilmez. Dönen işlev bildirimi geri alır. */
  report: (name: string, problem: string) => () => void;
  /** Odağı alana verir. O adla bir alan yoksa `false`. */
  focus: (name: string) => boolean;
  /** Alanın değeri değişti: sunucunun o alan için yazdığı hata ve "Saved" sözü kalkar. */
  changed: (name: string) => void;
}

export const FormContext = createContext<FormScope | null>(null);

/** Alanın formdan aldığı. Formun dışında ya da adı olmayan alanda ikisi de yoktur. */
export interface FormFieldLink {
  /** Formun bu alana yazdığı hata. */
  error?: string | undefined;
  /** Değer değişince çağrılır. */
  changed?: (() => void) | undefined;
}

/**
 * Alanı forma adıyla bağlar. Hazır alanlar kendisi bağlanır; kendi alanını kuran da bunu kullanır. `focus` odağı alana verir,
 * `label` alanın ekrandaki adıdır: formun üstündeki listede hatanın önüne yazılır.
 */
export function useFormError(name: string | undefined, focus: () => void, label?: string): FormFieldLink {
  const form = useContext(FormContext);
  const focusNow = useEffectEvent(focus);
  const register = form?.register;
  useEffect(() => (name === undefined ? undefined : register?.(name, () => focusNow(), label)), [name, label, register]);
  return form && name !== undefined ? { error: form.errors[name], changed: () => form.changed(name) } : {};
}

/** Alanın kendi bulduğu hatayı forma verir. Cümleyi alan kendisi gösterir; form yalnızca göndermez ve odağı oraya taşır. */
export function useFormProblem(name: string | undefined, problem: string | undefined): void {
  const report = useContext(FormContext)?.report;
  useEffect(() => (name === undefined || problem === undefined ? undefined : report?.(name, problem)), [name, problem, report]);
}

/** `useForm` ayarları. */
export interface FormOptions {
  validate?: (() => FormErrors) | undefined;
  /** Yalnızca web: tarayıcının zorunlu saydığı ama boş kalan alanlar. Gönderirken sorulur. */
  check?: (() => FormErrors) | undefined;
  onSubmit: () => void | FormErrors | Promise<void | FormErrors>;
  /** Sunucudan durum olarak gelen hatalar. Nesne değişince yenileri yazılır, odak onlara gider. Sayfayla birlikte gelen odağı taşımaz. */
  errors?: FormErrors | undefined;
  /** Verilirse kaydın hâlini uygulama yönetir. */
  phase?: FormPhase | undefined;
}

const none: FormErrors = {};
const without = (errors: FormErrors, name: string): FormErrors => (errors[name] ? { ...errors, [name]: undefined } : errors);

/** Formun davranışı: denetle, gönder, hatayı alanına götür, kaydın sonucunu söyle. */
export function useForm({ validate, check, onSubmit, errors: sent, phase: given }: FormOptions) {
  const [own, setOwn] = useState<FormPhase>('idle');
  const phase = given ?? own;
  // Gönderirken yanlış bulunanlar. Yalnızca onların hatası görünür: yazarken yeni hata çıkmaz.
  const [held, setHeld] = useState<readonly string[]>([]);
  const [first] = useState(sent);
  const [returned, setReturned] = useState<FormErrors>(sent ?? none);
  const [missed, setMissed] = useState(0);
  // Son hatalı gönderişte bulunanlar. Düzelen de burada kalır, form kabul edilince hepsi kalkar.
  const [found, setFound] = useState<readonly FormProblem[]>(() => (formProblems(returned).length > 1 ? formProblems(returned) : []));
  const [labels, setLabels] = useState<Readonly<Record<string, string | undefined>>>({});
  const fields = useRef(new Map<string, FormField>());
  const reported = useRef(new Map<string, string>());

  const now = held.length > 0 ? (validate?.() ?? none) : none;
  const still = held.filter((name) => now[name]);
  if (still.length !== held.length) setHeld(still);

  // Liste sayfadaki sırayı izler. Alanı olmayan hata başta durur: onu düzeltecek yer aşağıda yoktur.
  const order = Object.keys(labels);
  const placed = (list: readonly FormProblem[]) =>
    list.map((problem) => ({ ...problem, label: labels[problem.name], hasField: problem.name in labels })).sort((one, other) => order.indexOf(one.name) - order.indexOf(other.name));
  const problems = placed(formProblems({ ...returned, ...Object.fromEntries(still.map((name) => [name, now[name]])) }));
  const key = JSON.stringify(problems);
  const errors = useMemo<FormErrors>(() => Object.fromEntries((JSON.parse(key) as FormProblem[]).map(({ name, message }) => [name, message])), [key]);

  /** Hatalı döndüyse sayar. Çok hata ya da sayfada yeri olmayan hata varsa hepsi üstte listelenir. */
  const miss = (found: FormProblem[], early = false) => {
    if (found.length === 0) return false;
    setFound(found.length > 1 || found.some(({ name }) => !fields.current.has(name)) ? found : []);
    setLabels(Object.fromEntries([...fields.current].map(([name, { label }]) => [name, label])));
    if (!early) setMissed((count) => count + 1);
    setOwn('idle');
    return true;
  };
  const arrive = useEffectEvent((errors: FormErrors) => {
    setReturned(errors);
    miss(formProblems(errors), errors === first);
  });
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hangi hatanın alanı olduğu ancak alanlar kendini tanıtınca bilinir
    if (sent) arrive(sent);
  }, [sent]);
  const finish = (result: void | FormErrors, saved: FormPhase) => {
    setReturned(result ?? none);
    if (miss(formProblems(result ?? none))) return;
    setFound([]);
    setOwn(saved);
  };
  const submit = () => {
    if (phase === 'saving') return;
    const seen = { ...check?.(), ...Object.fromEntries(reported.current) };
    const found = validate?.() ?? none;
    setReturned(seen);
    setHeld(formProblems(found).map(({ name }) => name));
    if (miss(formProblems({ ...seen, ...found }))) return;
    const result = onSubmit();
    if (!isPromise(result)) {
      finish(result, 'idle');
      return;
    }
    setOwn('saving');
    result.then(
      (value) => finish(value, 'saved'),
      (error: unknown) => {
        setFound([]);
        setOwn('failed');
        reportCaught(error);
      },
    );
  };

  const latest = useRef(submit);
  useEffect(() => {
    latest.current = submit;
  });
  const register = useCallback((name: string, focus: () => void, label?: string) => {
    const field = { focus, label };
    fields.current.set(name, field);
    return () => {
      if (fields.current.get(name) === field) fields.current.delete(name);
    };
  }, []);
  const report = useCallback((name: string, problem: string) => {
    reported.current.set(name, problem);
    return () => {
      reported.current.delete(name);
      setReturned((errors) => without(errors, name));
    };
  }, []);
  const focus = useCallback((name: string) => {
    fields.current.get(name)?.focus();
    return fields.current.has(name);
  }, []);
  const changed = useCallback((name: string) => {
    setReturned((errors) => without(errors, name));
    setOwn((phase) => (phase === 'saved' ? 'idle' : phase));
  }, []);
  const saving = phase === 'saving';
  const scope = useMemo<FormScope>(() => ({ errors, saving, submit: () => latest.current(), register, report, focus, changed }), [errors, saving, register, report, focus, changed]);

  return {
    phase,
    problems,
    /** Formun üstünde listelenenler. Düzelen satır `fixed` olur ve yerinde kalır; tek hatada liste yoktur. */
    listed: placed(found).map((problem) => ({ ...problem, message: errors[problem.name] ?? problem.message, fixed: !errors[problem.name] })),
    /** Kaç kez hatayla döndü. Değişince odak listeye, tek hata varsa alanına gider. */
    missed,
    scope,
    submit,
  };
}
