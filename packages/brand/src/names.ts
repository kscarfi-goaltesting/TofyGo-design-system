// Markanın karşılığını vermesi gereken adlar. Bileşen adı ister; hangi dosyanın oynayacağını marka söyler.

/** Karakterin 16 hareketi. Bileşen adı ister; hangi çizimin oynayacağını marka söyler. */
export const characterMotionNames = [
  'hello',
  'peek-in',
  'breathe',
  'listen',
  'speak',
  'point',
  'correct',
  'not-yet',
  'think',
  'found',
  'stamp',
  'high-five',
  'jump',
  'walk',
  'pass-by',
  'rest',
] as const;

export type CharacterMotion = (typeof characterMotionNames)[number];

/** Karakterin hareketsiz durduğu dört yer: karşılama, uzun yükleme, boş ekran, kesilen bağlantı. Marka çizimini gösterir, yanına kendi pozlarını ekler. */
export const characterPlaces = ['welcome', 'loading', 'empty', 'offline'] as const;

/**
 * Anlar: ekranda olan ve duyulan ya da hissedilen her şey. Bileşen ses ya da titreşim istemez, bir an ister.
 * Anın sesi markanın `sounds/`, hissi `haptics/` klasöründedir. Karşılığı olmayan an sessiz geçer, görüntü değişmez.
 * İngilizce bir kelime çalarken ve çocuk konuşurken hiçbir an duyulmaz ve hissedilmez.
 */
export const momentNames = [
  // Dokunuş
  /** Buton, bağlantı, satır. */
  'tap',
  /** Ana buton. */
  'press',
  /** Şık, kart, sekme, kutu, liste satırı seçildi. */
  'select',
  'back',
  'switch-on',
  'switch-off',
  // Yalnızca his: sesi yoktur
  /** Kaydırıcının adımı, sürüklenen kartın ya da çekilen sayfanın geçtiği eşik. */
  'step',
  /** Basılı tutunca açılan menü, yerinden kalkan kart. */
  'hold',
  /** Kelimeyi çalan buton. Duyulacak ses kelimenin kendisidir. */
  'listen',
  /** Geri alınamayan işlem onaylandı. Yalnızca yetişkinde. */
  'danger',
  // Ekran
  'screen-change',
  /** Kısa haber ve yalnızca ebeveynin açtığı bildirim. */
  'notice',
  // Cevap
  /** Dört çeşidi sırayla çalar. */
  'correct',
  'not-yet',
  /** Yardım geldi: ipucu ya da açılan cevap. */
  'hint',
  // Konuşma
  /** Sıra sende. Mikrofon bu an bitince açılır. */
  'your-turn',
  /** Kayıt kapandı. */
  'recorded',
  // İlerleme: dolan parça, kazanılan mürekkep, damga
  'skill-reading',
  'skill-listening',
  'skill-speaking',
  'skill-writing',
  'ink',
  /** Damganın kâğıda değdiği kare. */
  'stamp',
  'task-done',
  'city-done',
  'passport-open',
  // Oyun
  'card-flip',
  'match',
  'letter',
  'object-found',
  // Karakterin sesi: adı hareketin adıyla aynıdır
  'character-hello',
  'character-correct',
  'character-not-yet',
  'character-found',
  'character-think',
  'character-rest',
  'character-jump',
  'character-high-five',
  /** Adım: dört çeşidi sırayla çalar. */
  'character-walk',
  // Marka: bileşen istemez, uygulama ister
  /** Açılış. İlk açılış ekranının örnek sesi de budur. */
  'app-open',
  /** İmza ses: reklam ve video sonu. */
  'signature',
  /** Kısa imza: kısa video. */
  'signature-short',
] as const;
export type MomentName = (typeof momentNames)[number];

/** Yalnızca hissedilen anlar. Marka bunlara ses vermez. */
export const silentMoments = ['step', 'hold', 'listen', 'danger'] as const satisfies readonly MomentName[];

/** Sesi olabilecek anlar: markanın ses listesinin anahtarları. */
export type SoundName = Exclude<MomentName, (typeof silentMoments)[number]>;
export const soundNames = /* @__PURE__ */ momentNames.filter((name): name is SoundName => !(silentMoments as readonly string[]).includes(name));
