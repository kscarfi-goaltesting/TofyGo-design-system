import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'iOS ve Android’de listeyi aşağı çekerek ya da butona basarak yenileme.',
  when: ['Liste sunucudan gelir ve ekran açıkken eskiyebilir.', 'Öğretmen yeni raporun gelip gelmediğine bakıyordur.', 'Listenin tamamı tek seferde yenilenir.'],
  whenNot: [
    { text: 'Sayfa ilk kez yükleniyorsa', use: 'Skeleton' },
    { text: 'Yükleme başarısız olduysa', use: 'Alert' },
    { text: 'Çocuk ekranında. Orada içerik kendiliğinden tazelenir' },
  ],
  anatomy: {
    parts: [
      { name: 'Yenileme butonu', selector: '[role=button]', text: 'Çekmeden de yeniler.' },
      { name: 'Liste', selector: '[role=list]', text: 'Çekilince iner, altından pati çıkar.' },
    ],
  },
  rules: [
    { id: 'one-indicator', do: 'Yalnızca bu bileşenin göstergesi var.', dont: 'Listenin üstünde ikinci bir gösterge.', why: 'İki pati iki ayrı iş sürüyor gibi görünür.' },
    { id: 'lists-not-forms', do: 'Yenilenen şey bir liste.', dont: 'Yenilenen sayfada yazı alanı var.', why: 'Yazarken kayan parmak sayfayı yeniler ve yazılan silinebilir.' },
    { id: 'title-stays', do: 'Başlık yenilenen alanın dışında.', dont: 'Başlık listeyle birlikte iniyor.', why: 'Yenilenen şeyin liste olduğu, yalnızca liste inince anlaşılır.' },
  ],
  behavior: [
    { topic: 'Çekmek', text: 'Liste parmağın yarısı kadar iner. Dört parmak sırayla dolar, dördüncüsü dolunca bırakmak yeniler.' },
    { topic: 'Vazgeçmek', text: 'Dördüncü parmak dolmadan bırakılırsa ya da geri itilirse hiçbir şey olmaz.' },
    { topic: 'Buton', text: 'Listenin üstündeki buton aynı işi yapar. Butonla başlayan yenileme listeyi yerinden oynatmaz.' },
    { topic: 'Bitince', text: 'Liste yerine döner ve butonun yanında "Up to date" yazar. Yeni yenilemeye kadar orada kalır.' },
    { topic: '`refreshing`', text: '`onRefresh` içinde `true` yapılır. Liste bunu yarım saniye bekler, gelmezse yerine döner ve yeniden çekilebilir.' },
    { topic: 'Dar kap', text: 'Liste kabını doldurur. Buton ve yanındaki söz dar yerde alt alta iner.' },
    { topic: 'Uzun metin', text: 'Yoktur: yalnızca kendi kısa sözleri görünür. Uzun liste her zamanki gibi kayar.' },
    { topic: 'Boş hâl', text: 'Boş liste de çekilir ve yenilenir. İçine `EmptyState` konur.' },
    { topic: 'Hata hâli', text: 'Yenileme başaramazsa uygulama `refreshing` değerini kapatır ve nedenini `Alert` ile yazar. Eski liste yerinde kalır.' },
  ],
  motion: {
    moments: [
      { when: 'Çekerken', what: 'Liste ve parmaklar parmağı izler. Süresi yoktur.', tokens: [] },
      { when: 'Bırakınca', what: 'Liste yenileme yerine ya da başa oturur.', tokens: ['motion.place'] },
      { when: 'Yenilerken', what: 'Amblem yerinde kalır. Dolu parmaklar solar, sonra sırayla dolar ve silinir.', tokens: ['motion.fade', 'motion.loading'] },
    ],
  },
  writing: {
    rules: ['Yazılar bileşenle gelir ve kısa tutulur.', 'Bitince ne olduğu söylenir: "Up to date".'],
    examples: [{ audience: 'adult', good: 'Güncel', bad: 'İşlem başarıyla tamamlandı' }],
  },
  accessibility: {
    keyboard: [{ keys: 'Enter ya da Boşluk', does: 'Butondayken yeniler.' }],
    says: ['Refresh, button', 'Refreshing', 'Up to date'],
    notes: ['Azaltılmış harekette liste yine parmağı izler. Bırakınca yol almadan yerine geçer.', 'Çekme hareketi okuyucu açıkken gerekmez, buton yeter.', 'Yenilemenin başı ve sonu bir kez söylenir.', 'Eşik geçilince telefon bir kez titrer.'],
  },
  related: ['Spinner', 'Skeleton', 'SafeAreaScreen', 'SwipeActions'],
} satisfies ComponentDoc;
