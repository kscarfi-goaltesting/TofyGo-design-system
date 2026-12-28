import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'iOS ve Android’de satırı kaydırınca çıkan ve satırdaki menüde de duran en fazla iki iş.',
  when: ['Öğretmen aynı işi art arda birçok satırda yapar.', 'İşler satırın kendisiyle ilgilidir: yazdır, sil.', 'Satıra dokunmak zaten başka bir şey açar.'],
  whenNot: [
    { text: 'İkiden çok iş varsa', use: 'DropdownMenu' },
    { text: 'Silinen geri gelmeyecekse önce sorulur', use: 'AlertDialog' },
    { text: 'Çocuk ekranında. Gizli hareket orada kullanılmaz', use: 'Button' },
  ],
  anatomy: {
    parts: [
      { name: 'Satır', selector: '[role=button]', text: 'Çoğunlukla `ListItem`. Sola kayar.' },
      { name: 'Menü butonu', selector: '[role=button][aria-expanded]', text: 'Aynı işleri menüde açar. Adı satırı söyler.' },
    ],
  },
  rules: [
    { id: 'name-the-row', do: 'Menünün adında satırın adı var.', dont: 'Her menünün adı "More".', why: 'Ekran okuyucuyla gezen kişi hangi raporun menüsünde olduğunu adından anlar.' },
    { id: 'not-the-main-job', do: 'Ana iş görünen bir buton.', dont: 'Ana iş kaydırmanın arkasında.', why: 'Kaydırmayı herkes denemez. Ekranın ana işi hiçbir zaman gizlenmez.' },
    { id: 'same-in-every-row', do: 'Her satırda aynı işler var.', dont: 'Yalnızca bir satır kayıyor.', why: 'Öğretmen hangi satırın kaydığını denemeden bilemez.' },
  ],
  behavior: [
    { topic: 'Kaydırmak', text: 'Satır sola doğru parmağı izler. Yarıyı geçince telefon bir kez titrer, bırakınca açık kalır.' },
    { topic: 'Hızlı itiş', text: 'Yarıyı geçmese de açar ya da kapatır.' },
    { topic: 'Kapanmak', text: 'İş yapılınca, satıra dokununca ya da başka bir satır açılınca kapanır.' },
    { topic: 'Kaydırmak silmez', text: 'Satır sonuna kadar çekilse de iş kendiliğinden yapılmaz. Butonuna basmak gerekir.' },
    { topic: 'Silme', text: '`danger` iş her zaman en dıştadır ve menüde en sondadır. Silinen geri gelebiliyorsa `Toast` onu geri getirmeyi sunar.' },
    { topic: 'Dar kap', text: 'Satır kabını doldurur. Kaydırınca açılan butonlar yazılarının genişliğindedir.' },
    { topic: 'Uzun metin', text: 'Satırdaki yazı alt satıra iner, butonlar satırın yüksekliğini alır. İşlerin adını kısa tutun.' },
    { topic: 'Boş hâl', text: 'Yoktur: yapılacak iş yoksa satır `SwipeActions` içine konmaz.' },
    { topic: 'Hata hâli', text: 'Bileşen işin sonucunu bilmez. Silinemeyen satır yerinde kalır ve nedenini `Toast` söyler.' },
  ],
  motion: {
    moments: [
      { when: 'Kaydırırken', what: 'Satır parmağı izler. Süresi yoktur.', tokens: [] },
      { when: 'Bırakınca', what: 'Satır açık ya da kapalı yerine kayar.', tokens: ['motion.slide'] },
    ],
  },
  writing: {
    rules: ['İş bir ya da iki kelimedir: "Print", "Delete report". Silen iş neyi sildiğini söyler.', 'Menünün adı satırı söyler: "Actions for Deniz".'],
    examples: [{ audience: 'adult', good: 'Raporu sil', bad: 'Bu raporu kalıcı olarak sil' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Satıra, sonra menü butonuna geçer.' },
      { keys: 'Enter ya da Boşluk', does: 'Menüyü açar.' },
    ],
    says: ['Deniz, button, actions available', 'Actions for Deniz, button, collapsed'],
    notes: ['Azaltılmış harekette satır yine parmağı izler. Bırakınca yol almadan yerine geçer.', 'Basılan satırda VoiceOver ve TalkBack işleri satırın kendi eylemleri olarak okur.', 'Kaydırınca çıkan butonlar okunmaz, aynıları menüdedir.'],
  },
  related: ['DropdownMenu', 'ListItem', 'PullToRefresh', 'ContextMenu'],
} satisfies ComponentDoc;
