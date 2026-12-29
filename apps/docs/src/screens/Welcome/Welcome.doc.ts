import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Uygulamanın ilk iki dakikası: Tofy pasaportu verir, çocuk bir şehir seçer ve ilk damgasını basar.',
  tone: 'welcome',
  device: 'phone',
  tryIt: ['“Open it” butonuna basın: pasaport Tofy\'nin elinden kalkar, büyür ve açılır.', 'Bir şehir seçin. Kartın tamamı butondur.', 'Kâğıda basılı tutun ve bırakın: ilk damga dokunduğunuz yere iner. “Stamp it” aynı işi kendisi yapar.', '“Open passport” ile pasaporta geçin. Damga bastığınız yerde durur.'],
  why: [
    { topic: 'Önce kazanç', text: 'İlk iki dakikada pasaportta çocuğun kendi eliyle bastığı bir damga vardır. Ad, okul ya da hesap istenmez.' },
    { topic: 'Adımda tek iş', text: 'Her adımda bir cümle ve bir ana buton bulunur. Çocuk iki saniyede ne yapacağını görür.' },
    { topic: 'Seçmek ilerlemektir', text: 'Şehir kartına basınca sonraki adım açılır. Ayrı bir “Next” butonu yoktur.' },
    { topic: 'Renk yol gösterir', text: 'Lila selam verir. Krem kâğıt pasaporttur: şehir onda seçilir, damga ona basılır.' },
    { topic: 'Dev iz geniş kapakta', text: 'Dev pati izi yalnızca ilk ekrandadır, çünkü orası uygulamanın kapağıdır. Telefonda ve dikey tablette durmaz: parmakları kesilir, pati diye okunmaz.' },
    { topic: 'İlk sayfa boş durmaz', text: 'Öbür üç şehrin yeri silik kesik çizgiyle bekler. Adları damga basılınca yazılır, çocuğun işi tektir.' },
    { topic: 'Pasaport gerçekten açılır', text: 'Çocuk butona basınca açılan şey Tofy\'nin elindeki pasaporttur. Şehirler onun sayfasında durur.' },
    { topic: 'Tofy sahnede', text: 'Önce el sallar, sonra pasaportu uzatır. Söz ile butonun arasını doldurur, telefonda ekranın enine yayılır: ilk ona bakılır. Damga basılınca sevinir ve seçilen şehrin eşyasını tutar.' },
  ],
} satisfies ScreenDoc;
