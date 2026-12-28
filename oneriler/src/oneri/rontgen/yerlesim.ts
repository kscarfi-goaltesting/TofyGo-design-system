import type { Gorunus, Kutu, Ornek, Parca } from './parcalar.ts';

type Yan = 'sol' | 'sag';
interface Yer {
  ornek: Ornek;
  yan: Yan;
  /** Numaranın ortası. */
  x: number;
  y: number;
}
export interface Isaret extends Parca {
  /** Her cihazda numaralanan örnek. O cihazda görünmüyorsa boş. */
  yerler: (Yer | undefined)[];
  /** Cihazın yanındaki satırın kutusu. Yanlarda yer yoksa boş: satırlar cihazın altına iner. */
  satir?: Kutu;
}

/** Ölçüler `rem`dir: yazı büyüyünce satır da büyür, yana sığmayınca alta iner. */
const satirEni = 13.5;
const satirBoyu = 3;
const satirArasi = 0.5;
const cizgi = 2.75;
const kenar = 1.5;
/** İki numaranın arası: 48 px'lik basma alanları birbirine binmez. */
const numaraArasi = 48;
/** Aradaki fark bundan azsa iki numara aynı hizada sayılır. */
const ayniHiza = 16;
/** Cihazın çerçevesi. */
export const cerceve = 8;
/** Parça çerçeveye bu kadar yakınsa numarası çerçevede durur. */
const yakin = 40;

/** Tek cihaz ve iki yanında bir satırlık yer varsa adlar yanlara dizilir. */
export const yandaMi = ({ cihazlar: [cihaz, ikinci], rem }: Gorunus) => !!cihaz && !ikinci && cihaz.x >= (satirEni + cizgi + kenar) * rem - 1;

/**
 * Numara telefonda çerçevenin üstünde durur, ekranın içini örtmez. Geniş cihazda parça çerçeveden uzaksa kendi köşesindedir.
 * Aynı parçadan birkaç tane varsa numara yeri boş olan ilkine gelir.
 */
function numarala(parcalar: Parca[], at: number, kap: Kutu, yanda: boolean): Map<string, Yer> {
  const yerler = new Map<string, Yer>();
  const [sol, sag] = [kap.x + cerceve, kap.x + kap.en - cerceve];
  const dar = ({ ornekler }: Parca) => ornekler[at]![0]!.en < kap.en * 0.6;
  // Dar parça kendi yanındadır; boydan boya olan, komşusu az yana gider.
  for (const parca of parcalar.filter(({ ornekler }) => ornekler[at]?.length).sort((a, b) => Number(dar(b)) - Number(dar(a)))) {
    const digerleri = [...yerler.values()];
    let enAz = Infinity;
    parca.ornekler[at]!.forEach((ornek, sira) => {
      const { x, y, en, boy } = ornek;
      const yakinYan: Yan = x + en / 2 < kap.x + kap.en / 2 ? 'sol' : 'sag';
      for (const yan of ['sag', 'sol'] as const) {
        const cercevede = yanda || (yan === 'sol' ? x - sol : sag - x - en) <= yakin;
        const nokta = cercevede ? { x: yan === 'sol' ? sol - cerceve / 2 : sag + cerceve / 2, y: y + boy / 2 } : { x: yan === 'sol' ? x - cerceve : x + en + cerceve, y };
        const dolu = digerleri.some((bir) => Math.abs(bir.x - nokta.x) < numaraArasi && Math.abs(bir.y - nokta.y) < numaraArasi);
        const yanBedeli = dar(parca) ? (yan === yakinYan ? 0 : 5) : digerleri.filter((bir) => bir.yan === yan).length;
        const bedel = sira + yanBedeli + (dolu ? 20 : 0) + (cercevede ? 0 : 3);
        if (bedel >= enAz) continue;
        enAz = bedel;
        yerler.set(parca.ad, { ornek, yan, ...nokta });
      }
    });
  }
  for (const yan of ['sol', 'sag'] as const) {
    const cercevedekiler = [...yerler.values()].filter((bir) => bir.yan === yan && (bir.x < sol || bir.x > sag)).sort((a, b) => a.y - b.y);
    ayir(cercevedekiler, numaraArasi, kap.y + 20, kap.y + kap.boy - 20);
  }
  return yerler;
}

/** `anahtar`: sağ üstte duran anahtarın boyu; sağdaki ilk satır onun altından başlar. Numara yukarıdan aşağı, aynı hizada soldan sağa artar. */
export function yerlestir(gorunus: Gorunus, anahtar: number): Isaret[] {
  const { cihazlar, parcalar, boy, rem } = gorunus;
  const yanda = yandaMi(gorunus);
  const numaralar = cihazlar.map((kap, at) => numarala(parcalar, at, kap, yanda));
  const isaretler: Isaret[] = parcalar.map((parca) => ({ ...parca, yerler: numaralar.map((bir) => bir.get(parca.ad)) }));
  const ilk = ({ yerler }: Isaret) => yerler.find(Boolean)!;

  isaretler.sort((a, b) => ilk(a).y - ilk(b).y);
  isaretler.forEach((bir, at) => {
    const sonraki = isaretler[at + 1];
    if (sonraki && ilk(bir).yan === 'sag' && ilk(sonraki).yan === 'sol' && ilk(sonraki).y - ilk(bir).y < ayniHiza) [isaretler[at], isaretler[at + 1]] = [sonraki, bir];
  });

  const [cihaz] = cihazlar;
  if (!yanda || !cihaz) return isaretler;
  const [en, yukseklik] = [satirEni * rem, satirBoyu * rem];
  for (const yan of ['sol', 'sag'] as const) {
    const sutun = isaretler.filter((bir) => ilk(bir).yan === yan);
    const ortalar = sutun.map((bir) => ({ y: ilk(bir).y }));
    ayir(ortalar, yukseklik + satirArasi * rem, (yan === 'sag' ? anahtar : kenar * rem) + yukseklik / 2, boy - kenar * rem - yukseklik / 2);
    const x = yan === 'sol' ? cihaz.x - cizgi * rem - en : cihaz.x + cihaz.en + cizgi * rem;
    sutun.forEach((bir, at) => (bir.satir = { x, y: ortalar[at]!.y - yukseklik / 2, en, boy: yukseklik }));
  }
  return isaretler;
}

/** Yukarıdan aşağı dizili ortaları en az `ara` kadar ayırır: önce aşağı iter, alttan taşanı yukarı alır. */
function ayir(ortalar: { y: number }[], ara: number, enUst: number, enAlt: number): void {
  let sinir = enUst;
  for (const orta of ortalar) {
    orta.y = Math.max(orta.y, sinir);
    sinir = orta.y + ara;
  }
  sinir = enAlt;
  for (const orta of [...ortalar].reverse()) {
    orta.y = Math.min(orta.y, sinir);
    sinir = orta.y - ara;
  }
}
