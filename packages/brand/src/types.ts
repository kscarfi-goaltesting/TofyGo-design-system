/** Markanın kimliği. Bileşen kodu markanın adını hiçbir yerde kendi yazmaz, buradan okur. */
export interface Brand {
  /** Klasör adı: `brands/<id>` */
  readonly id: string;
  /** Ekranda ve okunuşta geçen ad */
  readonly name: string;
  /** Yayımlanan pakette sınıf ve CSS değişkeni öneki */
  readonly prefix: string;
  /** Yayımlanan paketlerin kapsamı: `@acme` */
  readonly scope: string;
  /** Kontrollerin köşesi. `pill` yazan markada buton, alan ve sekme baştan sona haptır. */
  readonly shape: 'rounded' | 'pill';
}

/** Amblemin dört parçasından biri. Biçimi elipstir; `d` verilmişse o çizimdir ve elips onun içine sığan en büyüğüdür. */
export interface Segment {
  readonly cx: number;
  readonly cy: number;
  /** Yarı genişlik ve yarı yükseklik, parça dönmeden önce */
  readonly rx: number;
  readonly ry: number;
  /** Derece. Parça kendi merkezi çevresinde döner. */
  readonly rotate: number;
  /** Elips değilse parçanın çizimi, amblemdeki yerinde. `rotate` yalnızca içindeki elipsin eğimini söyler. */
  readonly d?: string;
}

/** İmza biçim: dört beceri, bekleme işareti, dev iz ve şehir penceresi hep bu çizimi okur. */
export interface EmblemShape {
  /** Markanın kendi amblemi mi? Değilse biçim yalnızca iş görür: ekranın köşesine iz basılmaz. */
  readonly own: boolean;
  readonly viewBox: string;
  /** Dört parçayı birleştiren gövde. Olmayabilir. */
  readonly base?: string;
  /** Sıra değişmez: reading, listening, speaking, writing. */
  readonly segments: readonly [reading: Segment, listening: Segment, speaking: Segment, writing: Segment];
  /** Gövdenin, gövde yoksa ilk parçanın içine sığan elips. Ekranı kaplayan iz bunun ortasından büyür. */
  readonly core: Pick<Segment, 'cx' | 'cy' | 'rx' | 'ry'>;
}

/** Şehir penceresinin ölçüleri, amblemin biriminde. */
export interface EmblemWindow {
  /** Penceredeki parça işarettekinden bu kadar büyüktür; ortası yerinde kalır. */
  readonly segmentScale: number;
  /** Büyümüş parçanın dışına çizilen çerçeve */
  readonly frame: number;
  /** Pencerenin en küçük genişliği (px). Altında düz amblem kullanılır. */
  readonly minWidth: number;
  /** Şehrin adının gövdedeki yeri: ortası, eni ve boyu, amblem boyunun oranı. Gövdesi olmayan amblemde ad altta durur. */
  readonly label?: { readonly x: number; readonly y: number; readonly width: number; readonly height: number };
  /** Şehir kesitinin çizim boyu */
  readonly view: { readonly width: number; readonly height: number };
}

/** Maskot. Maskotu olmayan markada `null` durur, hiçbir bileşen ona yer ayırmaz. */
export interface Character {
  readonly name: string;
  /** Karşılama pozunda elinde pasaport varsa çizimdeki yeri. Ekran geçişi pasaportu oradan kaldırır. */
  readonly passport?: HeldPassport;
}

/** Karakterin uzattığı pasaport, pozun çiziminde. Uzunluk, çizimin eninin ya da boyunun payıdır. */
export interface HeldPassport {
  /** Çizimin eni bölü boyu */
  readonly aspectRatio: number;
  /** Pasaportun ortası */
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** Eğimi ve yana yatışı, derece */
  readonly turn: number;
  readonly lean: number;
  /** Köşesinin yuvarlağı, çizimin eninin payı */
  readonly corner: number;
}

/** Harflerin eni, markanın fontlarında ölçülür. */
export interface LetterShape {
  /** Kalın yazıda sıradan bir küçük harfin eni, yazı boyunun katı. Tarayıcılar arası yuvarlama için yüzde bir payı vardır. */
  readonly strong: number;
  /** Başlık yazısında aynı ölçü */
  readonly title: number;
  /** Öbeğin en geniş harfi, sıradan harfin katı */
  readonly narrow: number;
  readonly slim: number;
  readonly small: 1;
  readonly digit: number;
  readonly capital: number;
  readonly wide: number;
}

/** Logonun harfleri ve simgeyle arasındaki ölçü, marka dosyasının biriminde. */
export interface LogoShape {
  readonly viewBox: string;
  /** İki renkli logoda ikinci parça ayrı durur. */
  readonly letters: { readonly first: string; readonly second?: string };
  readonly width: number;
  readonly height: number;
  /** Simgeyle yazının arası */
  readonly gap: number;
  /** Simgenin kenarı */
  readonly icon: { readonly horizontal: number; readonly stacked: number };
  /** Harf yollarının doldurma kuralı. Verilmezse SVG'nin kendi kuralı geçerlidir. */
  readonly fillRule?: 'evenodd';
}
