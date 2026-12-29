import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir butona bağlı, bir cümlelik açıklama.',
  when: ['Yazısız bir ikon butonunun işi daha açık anlatılacaksa.', 'Bir terim ya da sayı için kısa bir not gerekiyorsa.'],
  whenNot: [
    { text: 'Bilgi olmadan iş yapılamıyorsa, onu ekrana yazın', use: 'Text' },
    { text: 'İçinde buton, bağlantı ya da resim olacaksa', use: 'Popover' },
    { text: 'Bir alanın nasıl doldurulacağı anlatılacaksa, alanın açıklamasını kullanın', use: 'TextField' },
  ],
  anatomy: {
    story: 'Overview',
    parts: [
      { name: 'Balon', selector: '.ds-tooltip', text: 'Ters renkli zemin ve en çok bir cümle. En geniş hâli 280 px.' },
      { name: 'Buton', selector: '.ds-icon-button', text: 'Açıklamanın bağlı olduğu buton. Verilmezse bilgi butonu çizilir.' },
    ],
  },
  rules: [
    { id: 'extra-only', audience: 'adult', do: 'Açıklama, zaten anlaşılan şeye ek bilgi veriyor.', dont: 'Bilmeden devam edilemeyecek kural balonda saklı.', why: 'Balonu kimse açmak zorunda değil. Gizli duran kural, okunmamış kuraldır.' },
    { id: 'not-the-name', audience: 'adult', do: 'Balon yeni bir şey söylüyor.', dont: 'Balon, butonun yazısını yineliyor.', why: 'Ekran okuyucu ikisini art arda okur. Aynı sözü iki kez duymak zaman kaybettirir.' },
    { id: 'one-sentence', do: 'Tek kısa cümle.', dont: 'Bir paragraf.', why: 'Balon parmak ya da fare ayrılınca kapanır. Uzun yazı bitmeden kaybolur.' },
  ],
  behavior: [
    { topic: 'Fare', text: 'Butonun üstünde yarım saniye durunca açılır. Fare balona geçerse açık kalır.' },
    { topic: 'Klavye', text: 'Odak butona gelince beklemeden açılır.' },
    { topic: 'Dokunma', text: 'Bilgi butonuna dokununca açılır. İş yapan butonda yarım saniye basılı tutunca açılır ve butonun işi yapılmaz.' },
    { topic: 'Yer yoksa', text: 'Karşı yana geçer ve ekranın kenarından 8 px içeride kalır.' },
    { topic: 'Menüyle birlikte', text: 'Menü açan butonu da sarabilir. İkisi aynı butona bağlanır.' },
    { topic: 'Dar kap', text: 'Balon en çok 280 px genişler ve ekranın iki kenarından içeride kalır.' },
    { topic: 'Uzun metin', text: 'Cümle balonun içinde alt satıra iner. İki cümleyi aşıyorsa `Popover` kullanılır.' },
    { topic: 'Boş hâl', text: 'Yoktur: açıklaması olmayan butona sarılmaz.' },
    { topic: 'Hata hâli', text: 'Hata balonda söylenmez, çünkü dokununca kapanır. Alanın mesajı ya da `Alert` kullanılır.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca ve kapanınca', what: 'Butonuna bakan kenarından büyür ve belirir. Kapanınca oraya doğru küçülür.', tokens: ['motion.close', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Tek cümle yazılır, sonuna nokta konur.', 'Butonun adı balonda yinelenmez.'],
    examples: [
      { audience: 'child', good: 'One stamp for each city.', bad: 'This is the stamp section of your passport.' },
      { audience: 'adult', good: 'Prints both sides of the page.', bad: 'Print' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Butona gelince balonu açar, ayrılınca kapatır.' },
      { keys: 'Escape', does: 'Yalnızca balonu kapatır, içinde durduğu pencere açık kalır.' },
    ],
    says: ['More info, button, One stamp for each city.'],
    notes: ['Açıklama butona her zaman bağlıdır. Ekran okuyucu balonun görünmesini beklemez.', 'Balonun içine odak girmez.'],
  },
  related: ['Popover', 'IconButton', 'Text'],
} satisfies ComponentDoc;
