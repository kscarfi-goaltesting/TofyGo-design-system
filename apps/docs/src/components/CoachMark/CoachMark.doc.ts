import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'İlk kez gelene tek bir öğeyi gösteren, öğeyi kapatmayan balon.',
  when: ['Çocuk bir ekranı ilk kez açtıysa ve başlayacağı yer kendiliğinden anlaşılmıyorsa.', 'Yeni gelen bir özelliğin yeri bir kez gösterilecekse.'],
  whenNot: [
    { text: 'Soru cevaplanmadan önce sorunun ya da şıkların yanında: cevabı gösterdiği sanılır', use: 'HintButton' },
    { text: 'Açıklama her gelişte gerekliyse', use: 'Tooltip' },
    { text: 'Bilgi okunmadan devam edilemiyorsa, onu ekrana yazın', use: 'Text' },
    { text: 'Karar ya da form gerekiyorsa', use: 'Dialog' },
  ],
  anatomy: {
    story: 'Overview',
    parts: [
      { name: 'Çerçeve', selector: '.ds-coach-mark-halo', text: 'Gösterilen öğeyi 8 px dışından sarar, kenarı balonunkiyle aynıdır. Öğenin arkasında durur, dokunuşu almaz.' },
      { name: 'Balon', selector: '.ds-coach-mark__balloon', text: 'İki temada da beyazdır. Kuyruğu öğenin ortasına bakar. En geniş hâli 320 px.' },
      { name: 'Karakter', selector: '.ds-character-stage', text: 'Çocuk ekranında bir kez gösterir ve durur. Süstür, okunmaz. Yetişkin ekranında ve karakteri olmayan markada yeri de yoktur.' },
      { name: 'Cümle', selector: '.ds-coach-mark__message', text: 'Ne yapılacağını söyleyen tek cümle.' },
      { name: 'Tek buton', selector: '.ds-button[data-size="sm"]', text: '"Got it", sırada bir adım daha varsa "Next".' },
    ],
  },
  rules: [
    { id: 'one-thing', do: 'Ekranda tek balon, tek öğe.', dont: 'Bir ekranda iki balon birden açık.', why: 'Balon "buraya bak" der. İki yere birden bakılmaz.' },
    { id: 'not-the-answer', do: 'Balon dinleme butonunu gösteriyor.', dont: 'Cevaplanmamış soruda bir şıkkı gösteriyor.', why: 'Gösterilen şık doğru cevap sanılır. Yardım gerekiyorsa sırası bellidir: dinle, ipucu, cevap.' },
    { id: 'say-what-to-do', do: 'Cümle ne yapılacağını söylüyor.', dont: 'Cümle öğenin ne olduğunu anlatıyor.', why: 'Çocuk tanımı değil işi hatırlar. Cümle en çok sekiz kelimedir.' },
    { id: 'three-steps', do: 'Gezi iki adım.', dont: 'Gezi dokuz adım.', why: 'Üçüncüden sonra okunmaz. Kalan adımı, kişi o ekrana ilk geldiğinde gösterin.' },
  ],
  behavior: [
    { topic: 'Öğeye dokunma', text: 'Perde yoktur, öğe kullanılabilir kalır. Dokununca öğenin işi yapılır ve balon kapanır.' },
    { topic: 'Dışarı dokunma', text: 'Balonu kapatır. Dokunulan yerin işi de yapılır, kişi iki kez dokunmaz.' },
    { topic: 'Adımlar', text: '`onNext` verilirse buton "Next" olur ve yalnızca onu çağırır: sıradaki balonu uygulama açar. Başka her kapanış `onOpenChange(false)` ile bildirilir.' },
    { topic: 'Bir kez gösterme', text: 'Gösterildiğini bileşen saklamaz. `onOpenChange` gelince uygulama yazar ve bir daha açmaz.' },
    { topic: 'Yer yoksa', text: 'Balon karşı yana geçer, yanlara sığmıyorsa alta ya da üste iner. Öğenin üstünü örtmez, kuyruğu yine öğeye bakar.' },
    { topic: 'Karakterin eli', text: 'Çizim aynalanmaz, el hep aynı yanı gösterir. `placement="start"` ile karakter öğeye bitişik durur ve eli ona uzanır.' },
    { topic: 'Sayfa kayınca', text: 'Açılınca ekranın dışındaki öğe görünür yere gelir. Balon öğeyle birlikte kayar. Öğe gizlenince kapanır, görününce geri gelir.' },
    { topic: 'Dar kap', text: 'Balon ekranın iki kenarından 12 px içeride kalır. Yazı karakterin yanına sığmazsa üstüne çıkar.' },
    { topic: 'Uzun metin', text: 'Cümle alt satıra iner. Üç satırı geçen cümle balona değil ekrana yazılır.' },
    { topic: 'Boş hâl', text: 'Yoktur: cümle ve gösterilen öğe zorunludur.' },
    { topic: 'Hata hâli', text: 'Hata balonda söylenmez, çünkü dışarı dokununca kapanır. `Alert` kullanılır.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: 'Balon öğenin yönünden büyür, çerçeve belirir. Ardından karakter bir kez gösterir.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Kapanınca', what: 'Balon öğeye doğru küçülür ve silinir.', tokens: ['motion.close', 'motion.fade'] },
      { when: 'Azaltılmış harekette', what: 'Balon yerinde belirir, karakter gösteren karede durur.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Tek cümle, sonunda nokta.', 'Fiille başlar ya da neyin nerede olduğunu söyler.', 'Özelliği övmez, yeni olduğunu söylemez.'],
    examples: [
      { audience: 'child', good: 'Tap here to listen.', bad: 'Welcome! Discover our amazing new listening feature!' },
      { audience: 'adult', good: 'Print the class report from here.', bad: 'This is the print button.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Balonun butonu gösterilen öğeden hemen sonraki duraktır.' },
      { keys: 'Escape', does: 'Yalnızca balonu kapatır. Odak balondaysa öğeye döner.' },
    ],
    says: ['Tap here to listen.', 'Your stamps live here. 1 of 3'],
    notes: [
      'Açılınca odak yerinde kalır, cümle okunur. "Next" ile gelen balonda odak yeni butona geçer.',
      'Native’de balon ekranın üstünde çizilir, okuyucu onu içeriğin sonunda bulabilir. Gösterilen öğe balon kapanmadan da kullanılır.',
      'Android geri tuşu balonu kapatır. iOS’ta okuyucunun imleci balondayken iki parmakla Z çizmek de kapatır.',
      'Çerçeve ve karakter okunmaz. Ne olduğunu cümle tek başına söyler.',
    ],
  },
  related: ['Tooltip', 'Popover', 'HintButton', 'CharacterStage'],
} satisfies ComponentDoc;
