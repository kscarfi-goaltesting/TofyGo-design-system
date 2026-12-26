import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ToastProvider, useToast } from '@ds/ui';
import { ClassForm } from '@ekranlar/ClassForm/ClassForm.tsx';
import meta from '@ekranlar/ClassForm/ClassForm.stories.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { ClassForm as KartliForm } from './katilma/ClassForm.tsx';
import './katilma.css';

/** İki ekran sayfada çerçeve içinde durur: kendiliğinden kaydeden form, sayfada gezen kişinin odağını çalmaz. Çerçeveye dokununca odak yine işler. */
if (window !== parent) {
  const { focus } = HTMLElement.prototype;
  HTMLElement.prototype.focus = function (options) {
    if (document.hasFocus()) focus.call(this, options);
  };
}

/** Alana elle yazılmış gibi yazar ve alandan çıkar. */
const write = async (field: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, text: string) => {
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), 'value')!.set!.call(field, text);
  field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input', { bubbles: true }));
  await null;
  field.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  await null;
};

/**
 * Form dolu ve "Save the class" ekranda açılır: gerçek alanlara yazılır. "Oynat" bu hâline döndürür, 400 ms sonra gerçek butona basar.
 * Kayıt, hikâyedeki sunucu taklidi yüzünden 700 ms sürer.
 */
function DoluForm({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  useLayoutEffect(() => {
    const form = root.current!.querySelector('form')!;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const [name, start, end] = form.querySelectorAll<HTMLInputElement>('input[type=text]');
    void (async () => {
      await write(name!, 'Class 4B');
      await write(form.querySelector('select')!, 'words');
      await write(start!, '09/14/2026');
      await write(end!, '01/22/2027');
      await write(form.querySelector('textarea')!, 'We read a short story every Friday.');
      scrollTo(0, document.documentElement.scrollHeight);
      if (!round) return;
      // Basışın kendisi de görünsün: buton 120 ms basılı durur, sonra bırakılır.
      const save = form.querySelector<HTMLButtonElement>('.ds-form__actions button');
      timers.push(setTimeout(() => save?.setAttribute('data-pressed', ''), 400));
      timers.push(
        setTimeout(() => {
          save?.removeAttribute('data-pressed');
          save?.click();
        }, 520),
      );
    })();
    return () => timers.forEach(clearTimeout);
  }, [round]);
  useOyna(() => setRound((count) => count + 1));
  return (
    <div ref={root} style={{ display: 'contents' }}>
      <ToastProvider key={round}>{children}</ToastProvider>
    </div>
  );
}

/** Yazdırınca sınıf sayfasındaki haberin aynısı çıkar. */
function Kartli() {
  const toast = useToast();
  // Kod örnektir ve sınıf sayfasının örnek verisiyle aynıdır.
  return <KartliForm {...meta.args} invite={{ code: 'RIVER 27', link: 'https://example.com/join/4B' }} onPrint={() => toast.show({ title: 'The join cards are on their way to the printer.', tone: 'correct' })} />;
}

export const Once = () => (
  <DoluForm>
    <ClassForm {...meta.args} />
  </DoluForm>
);
export const Sonra = () => (
  <DoluForm>
    <Kartli />
  </DoluForm>
);
