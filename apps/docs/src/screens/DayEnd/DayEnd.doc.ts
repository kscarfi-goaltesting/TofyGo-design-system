import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Günün izi ve veda. Kapatmak ödüldür.',
  tone: 'finale',
  device: 'phone',
  tryIt: ['“Finish the day” butonuna basın. Gece sayfası yana kayarak gelir, Tofy dinlenir.', 'Koyu temaya geçin. Kâğıt sayfa geceye uyar, damga ve iz okunur kalır.', 'Cihazı yatay telefona alın. İçerik kayar, buton erişilebilir kalır.'],
  why: [
    { topic: 'Bir tane daha denmez', text: 'Ekranda devam butonu yoktur. Tek ana buton günü bitirir, ikincisi uygulamayı kapatır.' },
    { topic: 'Yalnızca olan söylenir', text: 'Bugün bitenler tek cümledir. Bitmeyen görev ve gelinmeyen gün anılmaz.' },
    { topic: 'İz kalıcıdır', text: 'Dolan parmaklar, günler ve mürekkep eksilmez. Veda cümlesi de bunu söyler: “Your steps stay on the map.”' },
    { topic: 'Renk günü kapatır', text: 'Sayfa kâğıttan geceye geçer. Çocuk okumadan da günün bittiğini anlar.' },
  ],
} satisfies ScreenDoc;
