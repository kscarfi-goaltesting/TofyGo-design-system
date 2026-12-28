import type { ReactNode } from 'react';
import type { FormErrors } from '../logic/form.ts';
import type { CommonProps } from './shared.ts';

export const formPhases = ['idle', 'saving', 'saved', 'failed'] as const;
export type FormPhase = (typeof formPhases)[number];

/**
 * Birlikte gönderilen alanlar. Hatayı `name` ile alanına götürür, gönderince odağı ilk hataya taşır, kaydın sonucunu yazar.
 * Alanların değerini uygulama tutar. @adult
 */
export interface FormProps extends CommonProps {
  /** Formun adı: "New class". Ekranda görünmez, ekran okuyucu söyler. */
  label: string;
  /** Alanlar. Hatası gösterilecek alanın `name` değeri olur. */
  children: ReactNode;
  /** Alttaki butonlar. Gönderen buton `submit` alır: `<Button submit>Save</Button>`. */
  actions?: ReactNode | undefined;
  /**
   * Yanlış alanların adını ve cümlesini verir. Gönderince çalışır. Sonra yalnızca düzelen alanın hatası kaybolur, yazarken yeni hata çıkmaz.
   */
  validate?: (() => FormErrors) | undefined;
  /**
   * Denetimden geçen form gönderilince çalışır. Promise dönerse bitene kadar `savingMessage`, sonra `savedMessage` ya da `failedMessage` yazar.
   * Sunucunun bulduğu hata döndürülür: `return { code: 'This code is taken.' }`.
   */
  onSubmit: () => void | FormErrors | Promise<void | FormErrors>;
  /** Hataları sunucu durum olarak veriyorsa: `useActionState`, sayfayla gelen cevap. Nesne değişince yenileri yazılır. */
  errors?: FormErrors | undefined;
  /** Kaydın hâli. Verilirse siz yönetirsiniz. */
  phase?: FormPhase | undefined;
  /** Kaydedilirken görünen söz: "Sending the code…". Verilmezse "Saving…" */
  savingMessage?: string | undefined;
  /** Kaydedilince görünen söz. Verilmezse "Saved." Sonucu ekranın kendisi söylüyorsa boş verilir: söz çıkmaz. */
  savedMessage?: string | undefined;
  /** Kaydedilemeyince görünen cümle. Verilmezse hazır metin. */
  failedMessage?: string | undefined;
}
