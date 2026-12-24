import type { TeachingName } from './names.ts'

export interface TeachingPicture {
  /** Alt metin cevabı söylemez. */
  readonly alt: string
  readonly altTr: string
  /** Görselin altında duran cümle; yalnızca süreç karelerinde vardır. */
  readonly caption?: string
  readonly captionTr?: string
}

/**
 * Örnek içerik. Türkçe metinler marka deposundaki öğretim çizimi belgesinden alındı;
 * İngilizceler aynı belgeden, cümle başına sekiz kelimeye kısaltıldı.
 */
export const teachingPictures: Readonly<Record<TeachingName, TeachingPicture>> = {
  'ant-nest': {
    alt: 'An ant nest under the ground. It has rooms and tunnels.',
    altTr: 'Toprağın altında odaları ve tünelleri olan bir karınca yuvası.',
  },
  greenhouse: {
    alt: 'A gardener and a girl with plants.',
    altTr: 'Bir serada bahçıvan ve kız bitkilerin yanında.',
  },
  museum: {
    alt: 'A family in a museum. A large statue.',
    altTr: 'Müzede bir aile, büyük bir heykelin önünde duruyor.',
  },
  station: {
    alt: 'Five people are on a platform. A green train is behind them.',
    altTr: 'Peronda beş kişi var, arkada yeşil bir tren duruyor.',
  },
  telescope: {
    alt: 'It is night. A boy is at a telescope. His grandfather is with him.',
    altTr: 'Gece bir terasta çocuk teleskobun başında, dedesi yanında.',
  },
  'lake-van-1': {
    alt: 'A green valley. A mountain and a river.',
    altTr: 'Yeşil bir vadide bir dağ ve bir nehir.',
    caption: 'Long ago, a river flowed past a volcano.',
    captionTr: 'Çok eskiden bir yanardağın yanından bir nehir akıyordu.',
  },
  'lake-van-2': {
    alt: 'The same valley. Something orange comes down the mountain.',
    altTr: 'Aynı vadi. Dağdan turuncu bir şey iniyor.',
    caption: 'The volcano erupted. Lava blocked the river.',
    captionTr: 'Yanardağ patladı. Lavlar nehrin önünü kapattı.',
  },
  'lake-van-3': {
    alt: 'The same valley. The river stops behind something grey.',
    altTr: 'Aynı vadi. Nehir gri bir şeyin arkasında duruyor.',
    caption: 'The lava cooled and became rock. Water collected behind it.',
    captionTr: 'Lavlar soğuyup taşa dönüştü. Taşın arkasında su birikti.',
  },
  'lake-van-4': {
    alt: 'The same valley. The mountain is lower. The water is wide.',
    altTr: 'Aynı vadi. Dağ alçalmış, su genişlemiş.',
    caption: 'The top of the volcano fell in. Over time, the water became Lake Van.',
    captionTr: 'Yanardağın tepesi çöktü. Biriken su, çok uzun zamanda bir göle dönüştü: Van Gölü.',
  },
}
