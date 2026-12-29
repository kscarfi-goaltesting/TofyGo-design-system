import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'İçindekini belli bir en boy oranında tutan boş çerçeve.',
  when: ['Bir harita, video ya da çizim alanı yer kaplamadan önce de aynı boyda duracaksa.', 'Yan yana kartların üst parçaları eşit yükseklikte olacaksa.'],
  whenNot: [
    { text: 'İçinde yalnızca bir görsel varsa: oranı kendisi tutar', use: 'Image' },
    { text: 'Video konacaksa: çerçevesi hazırdır', use: 'VideoPlayer' },
  ],
  anatomy: { story: 'Default', parts: [{ name: 'Çerçeve', selector: '.ds-aspect-ratio', text: 'Genişliği kabından alır, yüksekliği orandan çıkar.' }] },
  rules: [
    { id: 'one-ratio', do: 'Yan yana kartlar aynı oranda.', dont: 'Her kart başka oranda.', why: 'Farklı oranlar satırı dişli gösterir. Göz kartların başlığını aynı çizgide bulamaz.' },
    { id: 'fits', do: 'Kare çizim kare çerçevede.', dont: 'Kare çizim çok geniş bir çerçevede.', why: 'Orana uymayan içerik ya kesilir ya iki yanında boşluk kalır.' },
    { id: 'not-text', do: 'Yazı kendi yüksekliğini buluyor.', dont: 'Yazı oranlı bir kutuya hapsedilmiş.', why: 'Yazı büyütülünce kutuya sığmaz. Kap uzar ama oranın bir anlamı kalmaz.' },
  ],
  behavior: [
    { topic: 'Oran', text: 'On iki hazır oran. Yatay: `5:4`, `4:3`, `3:2`, `16:10`, `16:9`, `2:1`, `21:9`. Dikey: `4:5`, `3:4`, `2:3`, `9:16`. Kare: `1:1`. Varsayılan 4:3, öğretim görsellerinin oranıdır.' },
    { topic: 'Uzun içerik', text: 'Oran en küçük boydur. İçerik sığmazsa kap uzar, hiçbir şey kesilmez.' },
    { topic: 'Dar kap', text: 'Kabının genişliğini alır, yüksekliği orandan gelir. Daralınca birlikte küçülür.' },
    { topic: 'Uzun komşu', text: 'Aynı satırda daha uzun bir kart olsa da uzamaz, oranı aynı kalır.' },
    { topic: 'Boş hâl', text: 'Oran yerini korur, bu yüzden içerik gelmeden de sayfa kaymaz.' },
    { topic: 'Hata hâli', text: 'Yoktur: boş bir çerçevedir. Gelmeyen görseli içindeki `Image` anlatır.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Kendi yazısı yoktur. İçine yazı konacaksa bir iki kelimedir.'],
    examples: [
      { audience: 'child', good: 'Istanbul', bad: 'This is a picture of Istanbul' },
      { audience: 'adult', good: 'No map yet', bad: 'Map content is currently unavailable' },
    ],
  },
  accessibility: { keyboard: [], says: ['Yalnızca içindeki okunur'], notes: ['Rolü yoktur, okuma sırasını değiştirmez.'] },
  related: ['Image', 'VideoPlayer', 'Grid'],
} satisfies ComponentDoc;
