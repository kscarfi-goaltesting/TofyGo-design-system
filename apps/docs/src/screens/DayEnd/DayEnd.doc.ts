import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Günün izi ve veda. Kapatmak ödüldür.',
  tone: 'finale',
  device: 'phone',
  tryIt: ['“Finish the day” butonuna basın. Günün izi gecenin rengine döner, büyüyüp ekranı kaplar. Tofy dinlenir.', 'Koyu temaya geçin. Kâğıt sayfa geceye uyar, damga ve iz okunur kalır.', 'Cihazı yatay telefona alın. İçerik iki sütuna geçer, buton ilk ekranda kalır.'],
  why: [
    { topic: 'Bir tane daha denmez', text: 'Ekranda devam butonu yoktur. Tek ana buton günü bitirir, ikincisi uygulamayı kapatır.' },
    { topic: 'Yalnızca olan söylenir', text: 'Bugün bitenler tek cümledir. Bitmeyen görev ve gelinmeyen gün anılmaz.' },
    { topic: 'İz kalıcıdır', text: 'Dolan parmaklar, günler ve mürekkep eksilmez. Veda cümlesi de bunu söyler: “Your steps stay on the map.”' },
    { topic: 'Renk günü kapatır', text: 'Gece, çocuğun o gün doldurduğu izden büyür. Çocuk okumadan da günün bittiğini anlar.' },
    { topic: 'Tek iz, tek Tofy', text: 'Pati bu ekranda yalnızca günün izidir ve ekranın konusudur: tablette telefondakinden büyüktür. Telefonda Tofy vedayı bekler. Tablette günlerin yanında butonun kenarına basar, geniş ekranda sağ yarıda durur. İkisinde de bir kez el sallar.' },
  ],
} satisfies ScreenDoc;
