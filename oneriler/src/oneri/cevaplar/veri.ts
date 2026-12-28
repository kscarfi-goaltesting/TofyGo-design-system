export type Cevap = 'toast' | 'alert' | 'banner' | 'dialog' | 'alert-dialog' | 'sheet' | 'popover';

/** Kişi durumu bilir, bileşenin adını bilmez: satırda durum yazar, ad basınca çıkar. Nedenler bileşen sayfalarındaki kurallardandır. */
export const cevaplar: { id: Cevap; durum: string; ad: string; neden: string }[] = [
  { id: 'toast', durum: 'Olan işi haber ver', ad: 'Toast', neden: 'Biten işi söyler, birkaç saniye sonra kendiliğinden gider.' },
  { id: 'alert', durum: 'Haber sayfada kalsın', ad: 'Alert', neden: 'Sayfanın içinde, ilgili yerin yanında durur.' },
  { id: 'banner', durum: 'Bütün ekranı ilgilendiriyor', ad: 'Banner', neden: 'Ekranın en üstünde, kenardan kenara durur.' },
  { id: 'dialog', durum: 'Bir karar iste', ad: 'Dialog', neden: 'Ekranın önüne geçer, karar verilince kapanır.' },
  { id: 'alert-dialog', durum: 'Bu iş geri alınamaz', ad: 'AlertDialog', neden: 'Yetişkine bir kez sorar, yalnızca iki çıkışı vardır.' },
  { id: 'sheet', durum: 'Uzun liste göster', ad: 'Sheet', neden: 'Alttan gelir, uzunsa kayar, aşağı çekilince kapanır.' },
  { id: 'popover', durum: 'Bu butonu açıkla', ad: 'Popover', neden: 'Butonun yanında açılır, telefonda alttan gelir.' },
];
