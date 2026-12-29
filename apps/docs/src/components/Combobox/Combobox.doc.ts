import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Uzun bir listede yazarak seçim, yalnızca yetişkin ekranında.',
  when: ['Liste yirmi satırdan uzunsa: il, okul, öğrenci.', 'Kişi aradığının adını biliyorsa.', 'Seçenekler yazdıkça sunucudan geliyorsa.'],
  whenNot: [
    { text: 'Liste kısaysa', use: 'Select' },
    { text: 'Listede olmayan bir şey de yazılabilecekse', use: 'TextField' },
    { text: 'Birkaç şey birden seçilecekse', use: 'TagInput' },
    { text: 'Sayfadaki bir liste süzülecekse', use: 'SearchField' },
  ],
  anatomy: {
    story: 'Chosen',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Neyin seçildiği. Hep görünür.' },
      { name: 'Alan', selector: '.ds-field__control', text: 'Yazdıkça liste süzülür. Seçince adı burada durur.' },
      { name: 'Temizle', selector: '.ds-field-action', text: 'Yalnızca doluyken görünür. İmleç alanda kalır.' },
      { name: 'Aç', selector: '.ds-combobox__arrow', text: 'Yazmadan bütün listeyi gösterir.' },
    ],
  },
  rules: [
    { id: 'long-list', do: 'İki sınıf için Select.', dont: 'İki sınıf için yazılan alan.', why: 'Yazı alanı telefonda klavyeyi açar. Kısa listede dokunmak daha kolaydır.' },
    { id: 'next-step', do: 'Boş sonuç ne deneneceğini söylüyor.', dont: 'Boş sonuç yalnızca sayıyı söylüyor.', why: 'Kişi adı yanlış mı yazdı, okul mu yok bilemez. Bir sonraki adım onu aramaya döndürür.' },
    { id: 'only-listed', do: 'Serbest ad TextField ile alınıyor.', dont: 'Serbest ad listeden isteniyor.', why: 'Listede olmayan yazı alandan çıkınca silinir. Kişi yazdığının kaybolduğunu sanır.' },
    { id: 'say-what-to-type', do: 'Yer tutucu ne yazılacağını söylüyor.', dont: 'Yer tutucu alanın nasıl çalıştığını anlatıyor.', why: 'Uzun cümle dar alanda kesilir. Kişiye gereken tek bilgi aradığı şeyin adıdır.' },
  ],
  behavior: [
    { topic: 'Türkçe harfler', text: '"istanbul", "İstanbul" ve "ISTANBUL" aynı satırı bulur. "isik" yazan "Işık" sonucunu alır.' },
    { topic: 'Sıra', text: 'Önce yazılanla başlayanlar gelir, sonra içinde geçenler.' },
    { topic: 'Çok uzun liste', text: 'Bir seferde yüz satır çizilir. Kalanı yazdıkça bulunur, listenin sonunda “Keep typing to see more.” yazar.' },
    { topic: 'Sunucudan gelen liste', text: '`onSearch` verilirse liste süzülmez, gelen seçenekler olduğu gibi görünür. Beklerken `loading` verin; eski sonuçlar durur.' },
    { topic: 'Yarım yazı', text: 'Alandan çıkınca silinir ve son seçilen ad geri gelir. Yazıyı tamamen silmek seçimi de siler.' },
    { topic: 'Dar pencere', text: 'Web’de liste alanın yanında kalır, yazılan yazı görünür. Native’de alttan bir panel gelir, arama panelin içindedir.' },
    { topic: 'Uzun metin', text: 'Listedeki uzun ad alt satıra iner. Alanda tek satırda kalır ve yazdıkça kayar.' },
    { topic: 'Boş hâl', text: 'Eşleşme yoksa “No match. Try fewer letters.” yazar ve okunur. Cümleyi `emptyMessage` değiştirir.' },
    { topic: 'Hata hâli', text: '`status="danger"` ile kırmızı kenar, ikon ve `message` birlikte gelir. Çocuk ekranında aynı işi sarı `not-yet` görür. Seçim silinmez.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Liste açılınca', what: 'Alandan büyüyerek açılır, ok yukarı döner. Native’de panel alttan gelir.', tokens: ['motion.open', 'motion.sheet', 'motion.fade'] },
      { when: 'Bekleme bir saniyeyi geçince', what: 'Web’de okun yerine dolan bir pati gelir. Native’de yazı panelde yazılır, pati de oradaki aramanın başındadır.', tokens: ['motion.fade'] },
      { when: 'Seçince', what: 'Tik satıra basılır, liste geri çekilir.', tokens: ['motion.check', 'motion.close'] },
    ],
  },
  writing: {
    rules: ['Etiket bir addır: "School".', 'Yer tutucu ne yazılacağını söyler: "Type a school name".', 'Boş sonuç önce durumu, sonra adımı söyler.'],
    examples: [
      { audience: 'adult', good: 'No match. Try the first word of the name.', bad: 'No results found' },
      { audience: 'adult', good: 'Type a school name', bad: 'Search or select…' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Yazmak', does: 'Listeyi açar ve süzer.' },
      { keys: 'Aşağı ve yukarı ok', does: 'Satırlarda gezer. Liste kapalıysa hepsini açar.' },
      { keys: 'Enter', does: 'İşaretli satırı seçer. Hiçbir satır işaretli değilse seçim değişmez.' },
      { keys: 'Esc', does: 'Listeyi kapatır, seçili ad geri gelir.' },
    ],
    says: ['City, combo box, type a city', '5 results', 'İstanbul, 1 of 5', 'No match. Try fewer letters.'],
    notes: ['Yazarken imleç alandan ayrılmaz; gezilen satır yine okunur.', 'Liste açıkken dışarı dokunmak yalnızca listeyi kapatır, alttaki butona basmaz.', 'Native’de ok tuşu yoktur: okuyucu satırları sırayla gezer, panel kapatma butonuyla da kapanır.'],
  },
  related: ['Select', 'SearchField', 'TagInput', 'TextField'],
} satisfies ComponentDoc;
