import { sirali } from './liste.ts';

export { siram, vazgecilenler } from './liste.ts';

/** Bir önerinin beş sorusu. Metinler kısa durur; asıl söz canlı örneğindir. */
export interface Oneri {
  no: number;
  id: string;
  ad: string;
  /** Tek cümlede ne olduğu. */
  ozet: string;
  sorun: string;
  /** Sorunun bugünkü ekran görüntüsü, `public/` içinden. Büyük fikirlerde yoktur: onlar eksik bir şeyi değil, olmayan bir anı anlatır. */
  goruntu?: string;
  oneri: string;
  neden: string;
  bedel: string;
  klon: string;
  /** Marka paketinde mi, çekirdekte mi yaşar? */
  yer: 'marka paketi' | 'çekirdek' | 'ikisi';
  etki: 'yüksek' | 'orta' | 'düşük';
  /** Yetişkin ekranıysa. */
  kitle?: 'adult';
  /** Yalnızca masaüstünde görünen öneri doğrudan o boyda açılır. */
  boy?: 'telefon' | 'tablet' | 'masaustu';
  /** Tutamağın o boyda başladığı yer (yüzde). Farkı ortanın solunda kalan öneride daha küçüktür. */
  kes?: { telefon?: number; tablet?: number; masaustu?: number };
  /** Öneri bir harekettir: "İkisini oynat" butonu iki hâli aynı anda oynatır (`useOyna`). */
  oynar?: boolean;
  /** Dururken iki hâl aynıdır: fark ancak oynayınca görünür, sayfa bunu söyler. */
  duran?: boolean;
}

export const fikirler: Oneri[] = [
  {
    no: 1,
    id: 'damga',
    ad: 'Damgayı sen bas',
    ozet: 'Çocuk damgayı parmağıyla bastırır. İz onun elinden çıkar.',
    sorun: 'Bugün damga kendiliğinden iniyor. Ödülün en güzel anında çocuk izleyici kalıyor.',
    oneri: 'Çocuk sayfada bir yer seçer, bastırır, bekler ve bırakır. Bastıkça mürekkep yayılır. Kısa basışta damga dokulu, uzun basışta dolu çıkar.',
    neden: 'Her pasaport farklı olur. Sekiz şehrin sonunda çocuğun elinde kendi basılmış defteri kalır.',
    bedel: 'Yeni bir bileşen ve damganın yerini (iki sayı), açısını ve mürekkebini saklayan dört sayı. Yeni çizim ve yeni ses gerekmez.',
    klon: 'Damga çizimi, sapın amblemi, ses ve titreşim marka paketinden gelir. Bileşen kodu aynı kalır.',
    yer: 'çekirdek',
    etki: 'yüksek',
  },
  {
    no: 2,
    id: 'sokak',
    ad: 'Sokağı sesinle aydınlat',
    ozet: 'Çocuk konuştukça sokağın pencereleri yanar.',
    sorun: 'Bugün konuşurken yalnızca butonun çevresindeki halka büyüyor. Sesin ekranda bir karşılığı yok.',
    oneri: 'Ses yükseldikçe ışık lambadan dışarı yayılır. Söylenen her kelimeden sonra o pencereler yanık kalır. Duyulmayan kelimede hiçbir ışık sönmez.',
    neden: 'Çekinen çocuk da sesini duyurmak ister. Konuşmanın ödülü anında ve büyük görünür.',
    bedel: 'Her şehir çizimi için bir gece dosyası: renkler, lambanın ve camların yeri. Çizimlerin gece hâlini marka ekibi onaylamalı.',
    klon: 'Sahne ve gece renkleri marka paketinden gelir. Sahnesi olmayan markada bugünkü halka kalır.',
    yer: 'ikisi',
    etki: 'yüksek',
  },
  {
    no: 3,
    id: 'ezgi',
    ad: 'Günün ezgisi',
    ozet: 'Biten her görev bir nota bırakır. Gün sonunda çocuğun kendi ezgisi çalar.',
    sorun: 'Dört becerinin dört notası var. Yalnızca beceri dolarken duyuluyor, çocuk onları kendisi çalamıyor.',
    oneri: 'Gün sonunda pati bir çalgıya dönüşür: taban günün sırasını çalar, parmaklar tek tek basılır. Klavyede 1, 2, 3 ve 4 parmakların işini görür. İki iş biten günde iki nota ikişer kez çalar, ezgi kısalmaz; denemede “Bye, Tofy” o günü açar.',
    neden: 'Markanın sesi de dört nota ve bir vuruştur. Çocuk onu her gün kendi sırasıyla kurar.',
    bedel: 'Yeni bir bileşen ve günün görev sırası. Ses dosyaları bugünkülerdir, yenisi üretilmez.',
    klon: 'Notalar ve amblemin parçaları marka paketinden gelir. Sesi ya da tabanlı amblemi olmayan markada bugünkü gün sonu ekranı kalır.',
    yer: 'çekirdek',
    etki: 'orta',
  },
];

export const oneriler: Oneri[] = sirali.map((oneri, sira) => ({ ...oneri, no: fikirler.length + 1 + sira }));

/** Seçilip ana sisteme giren öneriler. Kartları burada kalır: ne değiştiği ve neden değiştiği okunur. */
export const sistemde = new Set(['damga', 'sahne', 'dinleyen', 'gece', 'pasaport', 'kahraman', 'duvar', 'kalabalik', 'cubuk', 'katilma', 'rapor', 'gorev', 'rontgen', 'atolye', 'arama', 'hece', 'uzun-yol', 'silme', 'yazdir', 'kurulur', 'cevaplar', 'dalga', 'bank']);

/** Kimlikten öneriye. Listeden çıkan öneri `undefined` döner. */
export const bul = (id: string) => [...fikirler, ...oneriler].find((oneri) => oneri.id === id);
