import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Uygulamanın ilk iki dakikası: Tofy pasaportu verir, çocuk bir şehir seçer ve ilk damgasını basar.',
  tone: 'welcome',
  device: 'phone',
  tryIt: ['“Open it” butonuna basın: pasaport Tofy\'nin elinden kalkar, büyür ve açılır.', 'Bir şehir seçin. Kartın tamamı butondur.', '“Press” ile damgayı basın: kalkar, hızla iner, mürekkebi yayılır.', '“Open passport” ile ilk damganın durduğu sayfaya geçin.'],
  why: [
    { topic: 'Önce kazanç', text: 'İlk dakikada pasaportta bir damga vardır. Çocuktan ad, okul ya da hesap istenmez.' },
    { topic: 'Adımda tek iş', text: 'Her adımda bir cümle ve bir ana buton bulunur. Çocuk iki saniyede ne yapacağını görür.' },
    { topic: 'Seçmek ilerlemektir', text: 'Şehir kartına basınca sonraki adım açılır. Ayrı bir “Next” butonu yoktur.' },
    { topic: 'Renk yol gösterir', text: 'Lila selam, krem pasaport sayfası seçim, gece damga içindir. Dev pati izi yalnızca ilk ekrandadır, çünkü orası uygulamanın kapağıdır.' },
    { topic: 'Pasaport gerçekten açılır', text: 'Çocuk butona basınca açılan şey Tofy\'nin elindeki pasaporttur. Şehirler onun sayfasında durur.' },
    { topic: 'Tofy sahnede', text: 'Önce el sallar, sonra pasaportu uzatır. Söz ile butonun arasında kalan yeri doldurur, ilk ona bakılır. Geniş ekranda söz ve buton sola geçer.' },
  ],
} satisfies ScreenDoc;
