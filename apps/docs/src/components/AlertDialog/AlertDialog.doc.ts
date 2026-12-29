import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Geri alınamayan işten önce yetişkine bir kez soran, yalnızca iki çıkışı olan pencere.',
  when: ['Silinen şey geri gelmeyecekse: sınıf, hesap, kayıt.', 'İş hemen başkalarına ulaşacaksa ve geri çekilemeyecekse: raporu göndermek.'],
  whenNot: [
    { text: 'İş geri alınabiliyorsa sormayın: hemen yapın, "Bring it back" butonunu gösterin', use: 'Toast' },
    { text: 'Form doldurulacaksa ya da ikiden çok seçenek varsa', use: 'Dialog' },
    { text: 'Çocuk bir ekrandan çıkıyorsa soru sormayın, doğrudan çıksın', use: 'IconButton' },
    { text: 'Çocuk ayarlara ya da mağazaya gidiyorsa', use: 'ParentGate' },
  ],
  anatomy: {
    story: 'WithList',
    parts: [
      { name: 'Başlık', selector: '.ds-overlay__title', text: 'Ne olacağını adıyla sorar. Telefonda ekran okuyucu buradan başlar.' },
      { name: 'Açıklama ve ayrıntı', selector: '.ds-overlay__body', text: 'Neyin gideceği ve geri gelip gelmeyeceği. Uzarsa kendi içinde kayar.' },
      { name: 'Vazgeç', selector: '.ds-alert-dialog__cancel', text: 'Zararsız buton. İlk odak buradadır, alt alta inince parmağa en yakın yerde durur.' },
      { name: 'Onay', selector: '.ds-alert-dialog__confirm', text: 'Yapılacak işi söyler. `danger` tonunda kırmızıdır ve ikonu vardır.' },
    ],
  },
  rules: [
    { id: 'say-what', audience: 'adult', do: 'Başlık ve buton işi adıyla söylüyor: "Delete Class 4B?", "Delete class".', dont: '"Are you sure?" ve altında "Yes", "Cancel".', why: 'Çoğu kişi yalnızca butonu okur. "Yes" neyin silineceğini söylemez.' },
    { id: 'name-the-loss', audience: 'adult', do: 'Neyin gideceği tek tek yazıyor.', dont: 'Yalnızca "This action cannot be undone." yazıyor.', why: 'Karar, kaybın ne olduğunu bilince verilir. Genel uyarı okunmadan geçilir.' },
    { id: 'red-means-gone', audience: 'adult', do: 'Rapor göndermek mor butonla onaylanıyor.', dont: 'Rapor göndermek kırmızı butonla onaylanıyor.', why: 'Kırmızı yalnızca silen iştedir. Her onay kırmızı olursa gerçek tehlike ayırt edilmez.' },
    { id: 'undo-first', audience: 'adult', do: 'Arşivlenen sınıf hemen gidiyor, üstteki haber "Bring it back" sunuyor.', dont: 'Arşivlemeden önce de pencere açılıp soruyor.', why: 'Her işe soran ekranda kişi okumadan basmaya alışır. Soruyu geri alınamayan işe saklayın.' },
  ],
  behavior: [
    { topic: 'Silineceklerin listesi', text: '`children` olarak verilir: `List` ve birkaç kısa `ListItem`. Satırlar pencerenin açıklamasıdır, cümleyle birlikte okunur.' },
    { topic: 'İş sürerken', text: '`onConfirm` bir Promise dönerse onay butonu bekler. İkinci basış, vazgeç, Esc ve geri tuşu o sırada çalışmaz.' },
    { topic: 'Hata hâli', text: 'Promise reddedilirse pencere açık kalır, ne olduğu butonların üstünde yazar ve hemen okunur. Onay butonuna yeniden basılabilir.' },
    { topic: 'Dışarı dokunma', text: 'Pencereyi kapatmaz, kapatma butonu da yoktur: iki çıkışı vardır.' },
    { topic: 'Dar pencere', text: '600 px altında alta yaslanır. Butonlar sığmazsa alt alta iner, vazgeç en altta kalır.' },
    { topic: 'Uzun metin', text: 'Başlık ve buton yazısı alt satıra iner. Uzun liste kayar; başlık, hata satırı ve butonlar yerinde kalır.' },
    { topic: 'Boş hâl', text: 'Yoktur: başlık, açıklama ve onay yazısı zorunludur. Vazgeçin yazısı verilmezse "Cancel" olur.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: 'Perde koyulaşır, pencere onu açan butonun yönünden büyür.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Kapanınca', what: 'Daha hızlı gider. İçindekiler kapanırken değişmez.', tokens: ['motion.close', 'motion.fade'] },
      { when: 'İş yapılamayınca', what: 'Hata satırı yerinde belirir. Pencere titremez, kırmızı parlamaz.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Başlık bir sorudur ve silinenin adını söyler.', 'Onay butonu başlıktaki fiili yineler, "Yes" ya da "OK" yazılmaz.', 'Sayılan şey listede durur, cümle yalnızca geri gelip gelmeyeceğini söyler.', 'Vazgeç butonu kalanı söyleyebilir: "Keep class".'],
    examples: [
      { audience: 'adult', good: 'Delete Class 4B?', bad: 'Are you sure?' },
      { audience: 'adult', good: 'Its reports are deleted too. This cannot be undone.', bad: 'Warning! This is a dangerous action!' },
      { audience: 'adult', good: '48 words', bad: 'All your progress' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Enter', does: 'Açılır açılmaz basılırsa vazgeçer: ilk odak zararsız butondadır.' },
      { keys: 'Tab', does: 'Vazgeç ile onay arasında gezer, pencereden çıkmaz.' },
      { keys: 'Escape', does: 'Vazgeçer. Odak pencereyi açan butona döner.' },
    ],
    says: ['Delete Class 4B?, alert dialog, Its reports are deleted too. This cannot be undone. Keep class, button.', 'Delete Deniz’s map?, alert dialog, You cannot get these back. 3 stamps, 48 words, 6 reports. Keep the map, button.', 'It did not work. Try again.'],
    notes: [
      'Onaydan sonra pencereyi açan buton da silindiyse odak onun durduğu yerde kalır: okuyucu orada yazan sonucu okur, sonraki Tab oradan sürer.',
      'Onay sürerken okuyucu "Loading" der. İş yapılamazsa hata cümlesi araya girer ve her denemede yeniden okunur.',
      'Penceredeki listeye verilen `label` okunmaz: tarayıcı adı görünce satırları atlardı.',
      'Native’de ekran okuyucu başlıktan başlar, sonra cümleyi ve her satırı sırayla okur. Android geri tuşu ve iOS’ta iki parmakla Z çizmek vazgeçer.',
      'Onayda yetişkinin telefonu kısaca titreyebilir. Ses çıkmaz.',
    ],
  },
  related: ['Dialog', 'Toast', 'ParentGate', 'Alert'],
} satisfies ComponentDoc;
