// Marka dosyalarının şeması: hangi alan zorunlu, türü ve sınırı ne, ne işe yarar. Eksik alan derlemede söylenir, uygulamada çıkmaz.

/** Sorun yoksa `undefined`, varsa ne yazılacağı. */
type Rule = (value: unknown) => string | undefined;
export interface Shape {
  readonly [field: string]: Rule | Shape;
}

type Json = { [key: string]: unknown };
const isObject = (value: unknown): value is Json => typeof value === 'object' && value !== null && !Array.isArray(value);
const filled = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';
const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

const rule = (passes: (value: unknown) => boolean, message: string): Rule => (value) => (passes(value) ? undefined : message);
const text = (message: string): Rule => rule(filled, message);
const number = (message: string, least = -Infinity, most = Infinity): Rule => rule((value) => isNumber(value) && value >= least && value <= most, message);
/** Sıfırdan büyük: süre, en, oran. */
const above = (message: string): Rule => rule((value) => isNumber(value) && value > 0, message);
const rising = (value: unknown): boolean => Array.isArray(value) && value.every((at: unknown, index) => isNumber(at) && at >= 0 && (index === 0 || at >= (value[index - 1] as number)));

/** `GroundTone` (`packages/art/src/types.ts`) */
const grounds = ['accent', 'welcome', 'record', 'finale', 'page', 'calm', 'brand', 'play', 'success'];
const inEnglish = 'neyin çizildiğini bir cümleyle İngilizce yaz. Ekran okuyucu bunu söyler.';
const inTurkish = 'aynı cümlenin Türkçesini yaz.';
const share = (message: string): Rule => number(`${message}, 0 ile 1 arası.`, 0, 1);

export const shapes = {
  face: {
    file: text('fontun dosya adını uzantısız yaz: "Acme-Bold".'),
    family: text('fontun aile adını yaz: "Acme Sans".'),
    weight: rule((value) => value === 400 || value === 700, 'ağırlığı yaz: 400 ya da 700.'),
  },
  logo: {
    viewBox: rule((value) => filled(value) && /^0 0 [\d.]+ [\d.]+$/.test(value), 'harflerin kutusunu yaz: "0 0 640 208".'),
    width: above('kutunun enini yaz.'),
    height: above('kutunun boyunu yaz.'),
    gap: number('simge ile harflerin arasını yaz, kutunun biriminde.', 0),
    icon: { horizontal: above('yan yana dizilişte simgenin kenarını yaz, kutunun biriminde.'), stacked: above('üst üste dizilişte simgenin kenarını yaz, kutunun biriminde.') },
  },
  segment: {
    cx: number('parçanın ortasını yaz: soldan uzaklığı.'),
    cy: number('parçanın ortasını yaz: üstten uzaklığı.'),
    rx: above('parçanın yarı enini yaz.'),
    ry: above('parçanın yarı boyunu yaz.'),
    rotate: number('parçanın eğimini derece olarak yaz. Düz duruyorsa 0.'),
  },
  motion: {
    duration: above('hareketin süresini ms olarak yaz.'),
    loop: rule((value) => typeof value === 'boolean', 'durmadan dönüyorsa `true`, bir kez oynuyorsa `false` yaz.'),
    fps: above('klibin saniyedeki kare sayısını yaz.'),
    frames: above('klibin toplam kare sayısını yaz.'),
    stillFrame: number('hareket azaltılınca duracak karenin sırasını yaz.', 0),
    cues: rule(rising, 'görüntünün vurduğu anları ms olarak sırayla yaz. Vuruş yoksa boş liste: [].'),
  },
  /** Yalnızca karakterin öbür hareketlerdekinden başka boyda durduğu harekette vardır. */
  stand: {
    scale: above('karakterin öbür hareketlerdeki boyuna oranını yaz: 0.9.'),
    x: number('ne kadar yanda durduğunu yaz, karenin oranı olarak. Ortadaysa 0, soldaysa eksi.', -1, 1),
    y: number('ne kadar aşağıda durduğunu yaz, karenin oranı olarak. Ayakları aynı çizgide tutar.', -1, 1),
  },
  /** Gövdenin içine sığan elips. Ekranı kaplayan iz bunun ortasından büyür. */
  core: {
    cx: number('elipsin ortasını yaz: soldan uzaklığı.'),
    cy: number('elipsin ortasını yaz: üstten uzaklığı.'),
    rx: above('elipsin yarı enini yaz. Gövdeden taşarsa gece ekranın köşesini açıkta bırakır.'),
    ry: above('elipsin yarı boyunu yaz.'),
  },
  /** Yalnızca karşılama pozunda pasaport tutan karakterde vardır. */
  passport: {
    x: share('pasaportun ortasını yaz: çizimin solundan uzaklığı'),
    y: share('pasaportun ortasını yaz: çizimin üstünden uzaklığı'),
    width: share('pasaportun enini yaz, çizimin eninin oranı olarak'),
    height: share('pasaportun boyunu yaz, çizimin boyunun oranı olarak'),
    turn: number('pasaportun eğimini derece olarak yaz. Düz duruyorsa 0.', -90, 90),
    lean: number('pasaportun yana yatışını derece olarak yaz. Yatmıyorsa 0.', -45, 45),
    corner: share('köşesinin yuvarlağını yaz, çizimin eninin oranı olarak'),
  },
  pose: { alt: text(inEnglish), altTr: text(inTurkish), aspectRatio: above('çizimin en boy oranını yaz: eni bölü boyu.') },
  sound: {
    files: rule((value) => Array.isArray(value) && value.length > 0 && value.every(filled), 'ses dosyalarının adını uzantısız yaz: ["tap"].'),
    level: number('sesin düzeyini LUFS olarak yaz: -30.', -100, 0),
    gain: above('çalarken uygulanan katsayıyı yaz. Dosya olduğu gibi çalıyorsa 1.'),
    duration: above('dosyanın süresini ms olarak yaz.'),
    audible: above('duyulan kısmın süresini ms olarak yaz.'),
  },
  city: {
    name: text('şehrin İngilizce adını yaz.'),
    nameTr: text('şehrin Türkçe adını yaz.'),
    alt: text(inEnglish),
    altTr: text(inTurkish),
    ground: rule((value) => grounds.includes(value as string), `damganın durduğu tonu yaz: ${grounds.join(', ')}.`),
    focusX: share('dar pencerede ortada kalacak yeri yaz'),
    map: { x: share('dünya haritasındaki yerini yaz: soldan uzaklığı'), y: share('dünya haritasındaki yerini yaz: üstten uzaklığı') },
  },
  word: { en: text('kelimenin İngilizcesini yaz.'), tr: text('kelimenin Türkçesini yaz.'), alt: text(inEnglish) },
  /** Sahne, komşu ve öğretim çizimleri. */
  picture: { alt: text(inEnglish), altTr: text(inTurkish) },
} satisfies Record<string, Shape>;

/** Şemanın istediği alanlar: `icon.horizontal` gibi. */
export const fieldsOf = (shape: Shape, path = ''): string[] => Object.entries(shape).flatMap(([field, own]) => (typeof own === 'function' ? [path + field] : fieldsOf(own, `${path}${field}.`)));

/** Eksikleri `where` + alan adıyla söyler. Değer şemaya uyuyorsa `true`: kalan denetimler ona güvenir. */
export function fits(value: unknown, shape: Shape, where: string, error: (where: string, message: string) => void): boolean {
  const node = isObject(value) ? value : {};
  let whole = true;
  for (const [field, own] of Object.entries(shape)) {
    const message = typeof own === 'function' ? own(node[field]) : fits(node[field], own, `${where}${field}.`, error) ? undefined : '';
    if (message !== undefined) whole = false;
    if (message) error(`${where}${field}`, message);
  }
  return whole;
}
