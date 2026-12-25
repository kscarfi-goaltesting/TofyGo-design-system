import { warnOnce } from '@ds/core';
import type { IconData } from '@ds/icons';
import { useApp } from '../AppProvider/context.ts';

const reasons = {
  AlertDialog: 'Çocuğa "Emin misin?" diye sorulmaz: AlertDialog yalnızca yetişkinin ekranında durur. Çocuğun işi hemen olur ve geri alınabilir.',
  CopyButton: 'CopyButton yetişkin içindir: çocuk panoyla iş yapmaz. Kodu ekranda büyük yaz ya da QRCode göster.',
  DateRangePicker: 'DateRangePicker yetişkin içindir: çocuktan tarih istenmez. Onu ParentGate arkasındaki yetişkin ekranına taşı.',
  ErrorSummary: 'ErrorSummary yetişkin içindir: çocuğa düzeltilecekler listesi gösterilmez. Çocuğun yanlışı kendi yerinde, "not-yet" ile gösterilir.',
  FileUpload: 'Çocuk ekranında FileUpload durmaz: çocuktan dosya ya da fotoğraf istenmez. Onu ParentGate arkasındaki yetişkin ekranına taşı.',
  FilterBar: 'FilterBar yetişkin içindir: çocuk listeyi süzmez, sıradaki işini görür. Onu öğretmenin ya da ebeveynin ekranına taşı.',
  Footer: 'Footer yetişkin içindir: çocuğun ekranı bağlantı listesiyle bitmez. Tanıtım sayfasına ya da ayarların sonuna koy.',
  Form: 'Form yetişkin içindir: çocuktan bilgi istenmez. Çocuğun cevabını AnswerGroup ya da SpellRow alır, sonucu FeedbackBar söyler.',
  xs: 'Çocuk ekranında "xs" boy kullanılmaz: tablo ve araç çubuğu içindir. En küçük boy "sm".',
  danger: 'Çocuk ekranında kırmızı durmaz: silme işini ve hata bildiren parçayı ParentGate arkasındaki yetişkin ekranına taşı. Çocuğun yanlışı "not-yet" ile gösterilir.',
};

/** Yalnızca yetişkinin gördüğü parça çocuk ekranında çizilirse geliştiriciye bir kez yazar. Parça yine çizilir. */
export function useAdultOnly(part: keyof typeof reasons, used = true): void {
  const { audience } = useApp();
  if (used && audience === 'child') warnOnce(`adult-only:${part}`, reasons[part]);
}

/** Geri alınamayan işin iki kuralı: yalnızca yetişkinin ekranında durur ve kırmızının yanında ikonu vardır. */
export function useDanger(used: boolean, icon: IconData | undefined): void {
  useAdultOnly('danger', used);
  if (used && !icon) warnOnce('danger:icon', 'Kırmızı tek başına bir şey söylemez: "danger" işin yanına ikonunu ver, örneğin icon={TrashIcon}.');
}
