// "Hangisini seçmeli" bölümünün yedi durumu ve cevapları.
export interface Choice {
  /** Cevabın kitaptaki sayfası: `../toast/`. */
  id: 'toast' | 'alert' | 'banner' | 'dialog' | 'alert-dialog' | 'sheet' | 'popover';
  name: string;
  /** Butonun üstünde yazan durum. */
  when: string;
  /** Neden bu bileşen, tek cümle. */
  why: string;
}
export const choices: Choice[] = [
  { id: 'toast', name: 'Toast', when: 'Biten iş duyurulacak', why: 'Biten işi söyler, birkaç saniye sonra kendiliğinden gider.' },
  { id: 'alert', name: 'Alert', when: 'Haber sayfada kalacak', why: 'Sayfanın içinde, ilgili yerin yanında durur.' },
  { id: 'banner', name: 'Banner', when: 'Bütün ekranı ilgilendiriyor', why: 'Ekranın en üstünde, kenardan kenara durur.' },
  { id: 'dialog', name: 'Dialog', when: 'Bir karar gerekiyor', why: 'Ekranın önüne geçer, karar verilince kapanır.' },
  { id: 'alert-dialog', name: 'AlertDialog', when: 'Bu iş geri alınamaz', why: 'Yetişkine bir kez sorar, yalnızca iki çıkışı vardır.' },
  { id: 'sheet', name: 'Sheet', when: 'Uzun liste açılacak', why: 'Alttan gelir, uzunsa kayar, aşağı çekilince kapanır.' },
  { id: 'popover', name: 'Popover', when: 'Bir buton açıklanacak', why: 'Butonun yanında açılır, telefonda alttan gelir.' },
];
/** Sayfa bununla açılır: sınıf listesi örtülmez, butonun neyi açıkladığı görünür. */
export const opening: Choice['id'] = 'popover';
