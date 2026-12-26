import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { renderHook } from 'vitest-browser-react';
import { configure } from 'vitest-browser-react/pure';
import {
  ClipboardContext,
  FormContext,
  timing,
  useConfirm,
  useCopy,
  useForm,
  useFormError,
  type FormErrors,
  type FormOptions,
} from '../../src/logic/index.ts';
import { fakeClock } from '../helpers.ts';

configure({ reactStrictMode: true });

/** Dışarıdan bitirilen iş. */
function task<T>() {
  let done!: (value: T) => void;
  let fail!: (error: unknown) => void;
  const promise = new Promise<T>((resolve, reject) => {
    done = resolve;
    fail = reject;
  });
  return { promise, done, fail };
}

const nameIsMissing = 'Give the class a name.';
const levelIsMissing = 'Pick a level.';

/** İki alanlı küçük bir sınıf formu: değerleri uygulama tutar. */
const classForm = (onSubmit: FormOptions['onSubmit'] = () => {}) =>
  renderHook(() => {
    const [value, setValue] = useState({ name: '', level: '' });
    const validate = (): FormErrors => ({ name: value.name ? undefined : nameIsMissing, level: value.level ? undefined : levelIsMissing });
    return { form: useForm({ validate, onSubmit }), setValue };
  });

describe('form', () => {
  it('gönderilene kadar hata göstermez; gönderince hepsini gösterir ve kaydetmez', async () => {
    const onSubmit = vi.fn();
    const { result, act } = await classForm(onSubmit);
    expect(result.current.form.problems).toEqual([]);
    await act(() => result.current.form.submit());
    expect(result.current.form.problems).toEqual([
      { name: 'name', message: nameIsMissing, hasField: false },
      { name: 'level', message: levelIsMissing, hasField: false },
    ]);
    expect(result.current.form.missed).toBe(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('hata listesi alanın ekrandaki adını taşır; sayfada alanı olmayan hata başta durur ve bunu söyler', async () => {
    const { result, act } = await classForm();
    result.current.form.scope.register('name', () => {}, 'Class name');
    await act(() => result.current.form.submit());
    expect(result.current.form.problems).toEqual([
      { name: 'level', message: levelIsMissing, hasField: false },
      { name: 'name', message: nameIsMissing, label: 'Class name', hasField: true },
    ]);
  });

  it('düzelen hata hemen kalkar, yeniden bozulursa gönderene kadar dönmez', async () => {
    const { result, act } = await classForm();
    await act(() => result.current.form.submit());
    await act(() => result.current.setValue({ name: '4A', level: '' }));
    expect(result.current.form.scope.errors).toEqual({ level: levelIsMissing });
    await act(() => result.current.setValue({ name: '', level: '' }));
    expect(result.current.form.scope.errors).toEqual({ level: levelIsMissing });
    await act(() => result.current.form.submit());
    expect(Object.keys(result.current.form.scope.errors)).toEqual(['name', 'level']);
    expect(result.current.form.missed).toBe(2);
  });

  it('hatalar değişmedikçe içindekilere aynı nesne gider: alanlar boşuna çizilmez', async () => {
    const { result, act } = await classForm();
    await act(() => result.current.form.submit());
    const { scope } = result.current.form;
    await act(() => result.current.setValue({ name: '', level: '' }));
    expect(result.current.form.scope).toBe(scope);
  });

  it('kaydederken bekler, ikinci gönderme sayılmaz, bitince "kaydedildi" der', async () => {
    const save = task<void>();
    const onSubmit = vi.fn(() => save.promise);
    const { result, act } = await renderHook(() => useForm({ onSubmit }));
    await act(() => result.current.submit());
    expect(result.current.phase).toBe('saving');
    expect(result.current.scope.saving).toBe(true);
    await act(() => result.current.submit());
    expect(onSubmit).toHaveBeenCalledOnce();
    await act(async () => {
      save.done();
      await save.promise;
    });
    expect(result.current.phase).toBe('saved');
  });

  it('beklenmeyen hata yutulmaz: ekranda "kaydedilemedi", konsolda nedeni', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const save = task<void>();
    const { result, act } = await renderHook(() => useForm({ onSubmit: () => save.promise }));
    await act(() => result.current.submit());
    const cause = new Error('ağ yok');
    await act(async () => {
      save.fail(cause);
      await save.promise.catch(() => {});
    });
    expect(result.current.phase).toBe('failed');
    expect(error).toHaveBeenCalledWith(cause);
    error.mockRestore();
  });

  it('sunucunun bulduğu hata alanına gider, o alan değişince kalkar', async () => {
    const { result, act } = await renderHook(() => {
      const [code, setCode] = useState('RIVER');
      const form = useForm({ onSubmit: () => ({ code: 'This code is taken.' }) });
      return { form, code, setCode };
    });
    const { result: field, act: actField, rerender } = await renderHook(
      () => useFormError('code', () => {}),
      { wrapper: ({ children }) => <FormContext value={result.current.form.scope}>{children}</FormContext> },
    );
    await act(() => result.current.form.submit());
    expect(result.current.form.missed).toBe(1);
    expect(result.current.form.phase).toBe('idle');
    await rerender();
    expect(field.current.error).toBe('This code is taken.');
    await actField(() => field.current.changed?.());
    expect(result.current.form.problems).toEqual([]);
  });

  it('alanın kendi bildirdiği hata formu durdurur, düzelince iz bırakmaz', async () => {
    const onSubmit = vi.fn();
    const { result, act } = await renderHook(() => useForm({ onSubmit }));
    const drop = result.current.scope.report('day', 'Write the day like 12/23/2026.');
    await act(() => result.current.submit());
    expect(result.current.problems).toEqual([{ name: 'day', message: 'Write the day like 12/23/2026.', hasField: false }]);
    expect(onSubmit).not.toHaveBeenCalled();
    await act(() => drop());
    expect(result.current.problems).toEqual([]);
    await act(() => result.current.submit());
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it('tarayıcının boş bulduğu zorunlu alan da formu durdurur', async () => {
    const onSubmit = vi.fn();
    const own = { day: 'Write the day like 12/23/2026.' as string | undefined };
    const { result, act } = await renderHook(() => useForm({ check: () => own, onSubmit }));
    await act(() => result.current.submit());
    expect(result.current.problems).toEqual([{ name: 'day', message: own.day, hasField: false }]);
    expect(onSubmit).not.toHaveBeenCalled();
    own.day = undefined;
    await act(() => result.current.submit());
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it('çok hata üstte listelenir: düzelen satır yerinde kalır, form kabul edilince liste kalkar; tek hatada liste yoktur', async () => {
    const { result, act } = await classForm();
    const forget = [result.current.form.scope.register('name', () => {}), result.current.form.scope.register('level', () => {})];
    const rows = () => result.current.form.listed.map(({ name, fixed }) => (fixed ? `${name} ✓` : name));
    await act(() => result.current.form.submit());
    expect(rows()).toEqual(['name', 'level']);
    await act(() => result.current.setValue({ name: '4A', level: '' }));
    expect(rows()).toEqual(['name ✓', 'level']);
    await act(() => result.current.setValue({ name: '4A', level: 'B1' }));
    expect(rows()).toEqual(['name ✓', 'level ✓']);
    await act(() => result.current.form.submit());
    expect(rows()).toEqual([]);
    await act(() => result.current.setValue({ name: '4A', level: '' }));
    await act(() => result.current.form.submit());
    expect(rows()).toEqual([]);
    // Sayfada yeri olmayan hata tek başına da listelenir: yoksa kimse göremezdi.
    forget.forEach((drop) => drop());
    await act(() => result.current.form.submit());
    expect(rows()).toEqual(['level']);
  });

  it('"kaydedildi" sözü alan değişince kalkar, bekleme ve hata sözü kalkmaz', async () => {
    const { result, act } = await renderHook(() => useForm({ onSubmit: () => Promise.resolve() }));
    await act(async () => result.current.submit());
    expect(result.current.phase).toBe('saved');
    await act(() => result.current.scope.changed('name'));
    expect(result.current.phase).toBe('idle');
  });

  it('odağı adıyla alana verir; alan sayfadan çıkınca adı da silinir', async () => {
    const { result } = await renderHook(() => useForm({ onSubmit: () => {} }));
    const focus = vi.fn();
    const forget = result.current.scope.register('name', focus);
    expect(result.current.scope.focus('name')).toBe(true);
    expect(focus).toHaveBeenCalledOnce();
    forget();
    expect(result.current.scope.focus('name')).toBe(false);
  });

  it('formun dışındaki alan formdan bir şey beklemez', async () => {
    const { result } = await renderHook(() => useFormError('name', () => {}));
    expect(result.current).toEqual({});
  });
});

describe('onay penceresi', () => {
  it('kısa iş hemen kapatır', async () => {
    const onClose = vi.fn();
    const { result, act } = await renderHook(() => useConfirm({ open: true, onConfirm: () => {}, onClose }));
    await act(() => result.current.confirm());
    expect(onClose).toHaveBeenCalledOnce();
    expect(result.current.phase).toBe('idle');
  });

  it('kapanan pencerede son görünen butona basmak işi yeniden yapmaz', async () => {
    const onConfirm = vi.fn();
    const { result, act, rerender } = await renderHook((props?: { open: boolean }) => useConfirm({ open: props!.open, onConfirm, onClose: () => {} }), { initialProps: { open: true } });
    const { confirm } = result.current;
    await act(() => confirm());
    await rerender({ open: false });
    // Giden pencere son hâliyle durur: butonu hâlâ açıkkenki işi taşır.
    await act(() => confirm());
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it('iş sürerken ne ikinci kez onaylanır ne vazgeçilir', async () => {
    const remove = task<void>();
    const onConfirm = vi.fn(() => remove.promise);
    const onClose = vi.fn();
    const { result, act } = await renderHook(() => useConfirm({ open: true, onConfirm, onClose }));
    await act(() => result.current.confirm());
    expect(result.current.phase).toBe('busy');
    await act(() => result.current.confirm());
    await act(() => result.current.cancel());
    expect(onConfirm).toHaveBeenCalledOnce();
    expect(onClose).not.toHaveBeenCalled();
    await act(async () => {
      remove.done();
      await remove.promise;
    });
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('olmayan iş pencereyi açık bırakır, yeniden denenir ya da vazgeçilir', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const onClose = vi.fn();
    const { result, act } = await renderHook(() => useConfirm({ open: true, onConfirm: () => Promise.reject(new Error('ağ yok')), onClose }));
    await act(async () => result.current.confirm());
    expect(result.current.phase).toBe('failed');
    expect(onClose).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalledOnce();
    await act(() => result.current.cancel());
    expect(onClose).toHaveBeenCalledOnce();
    expect(result.current.phase).toBe('idle');
    error.mockRestore();
  });

  it('uygulama pencereyi kendisi kapatıp yeniden açarsa eski hata görünmez', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { result, act, rerender } = await renderHook((props?: { open: boolean }) => useConfirm({ open: props!.open, onConfirm: () => Promise.reject(new Error('ağ yok')), onClose: () => {} }), { initialProps: { open: true } });
    await act(async () => result.current.confirm());
    expect(result.current.phase).toBe('failed');
    await rerender({ open: false });
    // Kapanırken söz yerinde kalır: kaybolan pencerenin içi oynamaz.
    expect(result.current.phase).toBe('failed');
    await rerender({ open: true });
    expect(result.current.phase).toBe('idle');
    error.mockRestore();
  });
});

describe('kopyalama', () => {
  it('sağlayıcının panosuna yazar, "kopyalandı" sözü kendiliğinden kalkar', async () => {
    const clock = fakeClock();
    const write = vi.fn(() => Promise.resolve());
    const onCopied = vi.fn();
    const { result, act } = await renderHook(() => useCopy({ value: 'RIVER-27', onCopied, clock }), {
      wrapper: ({ children }) => <ClipboardContext value={write}>{children}</ClipboardContext>,
    });
    await act(() => result.current.copy());
    expect(write).toHaveBeenCalledWith('RIVER-27');
    expect(onCopied).toHaveBeenCalledOnce();
    expect(result.current.phase).toBe('copied');
    await act(() => clock.advance(timing.copied - 1));
    expect(result.current.phase).toBe('copied');
    await act(() => clock.advance(1));
    expect(result.current.phase).toBe('idle');
  });

  it('ikinci kopyalama süreyi baştan başlatır', async () => {
    const clock = fakeClock();
    const { result, act } = await renderHook(() => useCopy({ value: 'x', fallback: () => {}, clock }));
    await act(() => result.current.copy());
    await act(() => clock.advance(timing.copied - 100));
    await act(() => result.current.copy());
    await act(() => clock.advance(200));
    expect(result.current.phase).toBe('copied');
    expect(clock.pending()).toBe(1);
  });

  it('olmayan kopyalama söylenir ve kendiliğinden kalkmaz', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const clock = fakeClock();
    const { result, act } = await renderHook(() => useCopy({ value: 'x', clock }));
    await act(() => result.current.copy());
    expect(result.current.phase).toBe('failed');
    expect(clock.pending()).toBe(0);
    expect(error).toHaveBeenCalledOnce();
    error.mockRestore();
  });

  it('yeniden denenirken eski söz kalkar: ikinci hata da görülür ve okunur', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const second = task<void>();
    const write = vi.fn().mockRejectedValueOnce(new Error('kapalı')).mockReturnValueOnce(second.promise);
    const { result, act } = await renderHook(() => useCopy({ value: 'x', fallback: write, clock: fakeClock() }));
    await act(() => result.current.copy());
    expect(result.current.phase).toBe('failed');
    let running!: Promise<void>;
    await act(() => {
      running = result.current.copy();
    });
    expect(result.current.phase).toBe('idle');
    await act(async () => {
      second.fail(new Error('kapalı'));
      await running;
    });
    expect(result.current.phase).toBe('failed');
    error.mockRestore();
  });

  it('uygulamanın kendi hatası "kopyalanmadı" dedirtmez', async () => {
    const onCopied = () => {
      throw new Error('uygulamanın hatası');
    };
    const { result, act } = await renderHook(() => useCopy({ value: 'x', fallback: () => {}, onCopied, clock: fakeClock() }));
    await act(async () => {
      await expect(result.current.copy()).rejects.toThrow('uygulamanın hatası');
    });
    expect(result.current.phase).toBe('copied');
  });
});
