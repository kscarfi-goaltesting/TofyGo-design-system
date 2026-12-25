import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Solda kayıtların listesi, sağda seçilen kaydın ayrıntısı.',
  when: ['Öğretmen birçok kaydı art arda açar: çocuklar, raporlar, mesajlar.', 'Ayrıntıya bakarken listenin görünür kalması işi hızlandırır.', 'Aynı ekran telefonda da çalışmalıdır.'],
  whenNot: [
    { text: 'Solda uygulamanın sayfaları olacaksa', use: 'SideNavigation' },
    { text: 'Ayrıntı bir iki satırsa', use: 'Accordion' },
    { text: 'Kayıtlar yan yana karşılaştırılacaksa', use: 'Grid' },
  ],
  anatomy: {
    parts: [
      { name: 'Liste', selector: '.ds-split-view__list', text: 'Seçili satır işaretlidir. Dar kapta önce bu görünür.' },
      { name: 'Satır', selector: '.ds-split-view__list [data-visible]', text: 'Hangi kaydın açık olduğunu gösterir.' },
    ],
  },
  rules: [
    { id: 'mark-the-open-one', do: 'Açık olan kayıt listede seçili.', dont: 'Listede hangisinin açık olduğu belli değil.', why: 'Öğretmen kaldığı yeri bulamaz, aynı kaydı ikinci kez açar.' },
    { id: 'action-with-detail', do: 'Yazdırma butonu ayrıntının içinde.', dont: 'Yazdırma butonu listenin altında.', why: 'Listenin altındaki buton hangi çocuğun raporunu yazdıracağını söylemez.' },
    { id: 'short-list-name', do: 'Listenin adı kısa: "Class 4B".', dont: 'Listenin adı bir cümle.', why: 'Bu ad dar kapta geri butonunda yazar. Uzun ad butonu iki satıra böler.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Tek sütun görünür. `showDetail` hangisi olduğunu söyler; geri butonu listeye döner.' },
    { topic: 'Kırılım', text: '`sm` liste 600, `md` liste 840 pikselden sonra ayrıntıyla yan yana gelir. Ekrana değil kaba bakılır.' },
    { topic: 'Geri dönünce', text: 'Liste bıraktığı yerdedir. Web’de odak son basılan satıra döner.' },
    { topic: 'Android', text: 'Telefonun geri tuşu da ayrıntıdan listeye döner.' },
    { topic: 'Boş hâl', text: 'Hiçbir kayıt seçilmediyse ayrıntıya bir `EmptyState` konur.' },
    { topic: 'Uzun metin', text: 'Yazı alt satıra iner, sütun uzar. İki sütun sayfayla birlikte kayar, kendi kaydırma çubukları yoktur.' },
    { topic: 'Hata hâli', text: 'Kendi hata hâli yoktur. Yüklenemeyen kaydın yerine ayrıntıya `Alert` konur, liste kullanılır kalır.' },
  ],
  motion: {
    story: 'Narrow',
    moments: [
      { when: 'Dar kapta satıra basınca', what: 'Ayrıntı satırın sonundan kayar ve belirir.', tokens: ['motion.slide', 'motion.fade'] },
      { when: 'Geri dönünce', what: 'Liste satırın başından kayar ve belirir.', tokens: ['motion.slide', 'motion.fade'] },
      { when: 'Geniş kapta', what: 'Hareket yoktur; liste de ayrıntı da yerindedir.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Listenin adı kayıtların adıdır: "Reports".', 'Ayrıntının adı açık olan kayıttır: "Deniz".'],
    examples: [{ audience: 'adult', good: 'Raporlar', bad: 'Geri dönmek için basın' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Listeden ayrıntıya geçer.' },
      { keys: 'Enter', does: 'Satırı açar. Dar kapta odak ayrıntıya geçer.' },
    ],
    says: ['Class 4B, region', 'Deniz, region', 'Back to Class 4B, button'],
    notes: ['Geniş kapta satır seçilince odak listede kalır. Art arda kayıt gezilebilir.', 'iOS ve Android’de geri dönünce okuyucunun imleci listenin başına gelir.'],
  },
  related: ['SideNavigation', 'ListItem', 'PageHeader', 'Sheet'],
} satisfies ComponentDoc;
