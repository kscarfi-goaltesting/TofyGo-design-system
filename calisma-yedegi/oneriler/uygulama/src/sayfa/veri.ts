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
  /** Öneri bir harekettir: "İkisini oynat" butonu iki hâli aynı anda oynatır (`useOyna`). */
  oynar?: boolean;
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
    bedel: 'Yeni bir bileşen ve damganın yerini, açısını, mürekkebini saklayan üç sayı. Yeni çizim ve yeni ses gerekmez.',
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
    bedel: 'Şehir çizimlerinin gece renkleri ve cam listesi. Çizimlerin gece hâlini marka ekibi onaylamalı.',
    klon: 'Sahne ve gece renkleri marka paketinden gelir. Sahnesi olmayan markada bugünkü halka kalır.',
    yer: 'ikisi',
    etki: 'yüksek',
  },
  {
    no: 3,
    id: 'ezgi',
    ad: 'Günün ezgisi',
    ozet: 'Biten her görev bir nota bırakır. Gün sonunda çocuğun kendi ezgisi çalar.',
    sorun: 'Dört becerinin dört notası var, ama hiçbir yerde birlikte duyulmuyor.',
    oneri: 'Gün sonunda pati bir çalgıya dönüşür. Taban günün sırasını çalar, parmaklar tek tek basılır. Klavyede 1, 2, 3 ve 4 aynı işi görür.',
    neden: 'Markanın sesi de dört nota ve bir vuruştur. Çocuk onu her gün kendi sırasıyla kurar.',
    bedel: 'Yeni bir bileşen ve günün görev sırası. Ses dosyaları bugünkülerdir, yenisi üretilmez.',
    klon: 'Notalar ve amblemin parçaları marka paketinden gelir. Dört parçalı amblemi olmayan markada dört yuvarlak çalar.',
    yer: 'çekirdek',
    etki: 'orta',
  },
];

/** Etkisi büyükten küçüğe. Numara sıradan gelir; büyük fikirler ilk üçü alır. */
const sirali: Omit<Oneri, 'no'>[] = [];
export const oneriler: Oneri[] = sirali.map((oneri, sira) => ({ ...oneri, no: fikirler.length + 1 + sira }));

/** Kimlikten öneriye. Listeden çıkan öneri `undefined` döner. */
export const bul = (id: string) => [...fikirler, ...oneriler].find((oneri) => oneri.id === id);

/** Uygulama sıram: öneri kimliği ve nedeni. */
export const siram: { id: string; neden: string }[] = [];
export const vazgecilenler: string[] = [];
