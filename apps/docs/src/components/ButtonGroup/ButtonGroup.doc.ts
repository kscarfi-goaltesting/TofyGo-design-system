import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Aynı şey üstünde çalışan butonları bir arada tutar: bitişik ya da aralıklı.',
  when: ['İki ya da üç buton aynı şeyi değiştiriyorsa: yazıyı büyütmek ve küçültmek.', 'Bir işin benzerleri hemen yanındaki menüde duracaksa: "Print" ve yanındaki ok.', 'Butonların arası, boyu ve dar ekrandaki düzeni tek yerden verilecekse.'],
  whenNot: [
    { text: 'Seçeneklerden biri seçiliyorsa', use: 'SegmentedControl' },
    { text: 'İkonlu işler çoksa ve sığmayanlar bir menüye girecekse', use: 'Toolbar' },
    { text: 'Ekranın altındaki ana iş ve yanındakiyse', use: 'ActionBar' },
  ],
  anatomy: {
    parts: [
      { name: 'Grup', selector: '.ds-button-group', text: 'Adını ekran okuyucu söyler. Boyu ve biçimi içindeki bütün butonlara verir.', frame: true },
      { name: 'Buton', selector: '.ds-button', text: '`Button`, `IconButton` ya da `ToggleButton`. Dıştaki köşeleri kendi köşesidir, içtekiler küçüktür.' },
    ],
  },
  rules: [
    { id: 'same-thing', do: 'İki buton da yazının boyunu değiştiriyor.', dont: 'Yapışık iki buton ayrı işler yapıyor.', why: 'Bitişik butonlar tek kontrol gibi okunur. Çocuk "Listen" ile "Settings" butonlarını aynı işin parçası sanır.' },
    { id: 'one-main', do: 'Bir ana buton, yanında ikincil buton.', dont: 'Yan yana iki ana buton.', why: 'İkisi aynı güçte durunca hangisine basılacağı belli olmaz.' },
    { id: 'not-a-choice', do: 'Hız SegmentedControl ile seçiliyor.', dont: 'Hız iki yapışık butonla seçiliyor.', why: 'Butonlar hangi hızın seçili olduğunu göstermez. SegmentedControl gösterir ve ekran okuyucuya da söyler.' },
    { id: 'delete-apart', audience: 'adult', do: 'Silme butonu gruptan ayrı duruyor.', dont: 'Silme butonu komşusuna yapışık.', why: 'Bitişik butonların arası 2 px: parmak biraz kayınca komşuya basar. Geri alınamayan iş ayrı durur.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Bitişik grup satıra sığmazsa bir bütün olarak alt alta iner. Aralıklı grupta yalnızca sığmayan buton alt satıra geçer.' },
    { topic: 'Uzun metin', text: 'Yazı kesilmez. Grup alt alta indikten sonra da sığmayan yazı, butonun içinde ikinci satıra geçer.' },
    { topic: 'Alt alta', text: 'Butonların eni en uzununki kadardır. İkonlar bir sütunda, yazılar bir sütunda durur; ikonsuz grupta yazı ortadadır. Büyük köşeler ilk butonun üstünde ve son butonun altındadır.' },
    { topic: 'Boy ve biçim', text: 'Grubun boyu ve biçimi, butonun kendi `size` ve `shape` değerinin önüne geçer: bir grupta iki boy karışmaz.' },
    { topic: 'Küçük boy', text: '`xs` ve `sm` bitişik grupta en az 48 px geniştir. Aralıklı grupta araları açılır: dokunma alanları arasında 8 px kalır.' },
    { topic: 'Bütün genişlik', text: '`fullWidth` verilirse butonlar eşit olur. Yazısı paya sığmayan kendi yerini alır, yazılı butonun yanındaki ikon kare kalır.' },
    { topic: 'Boş hâl', text: 'Tek buton kalırsa düz bir buton gibi görünür. Hiç buton kalmayacaksa grubu çizmeyin, okuyucu boş bir grubu okur.' },
    { topic: 'Hata hâli', text: 'Yoktur. Sonucu, işi yapan butonun yanındaki `Alert` ya da `Toast` söyler.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Grubun adı ortak işi söyler: "Text size". Ekranda yazmaz, okuyucu butonlardan önce söyler.', 'Adın içinde "group" ya da "buttons" geçmez: okuyucu grup olduğunu zaten söyler.', 'Butonların yazısı aynı kalıptadır: "Smaller" ve "Bigger", "Smaller" ve "Make it big" değil.'],
    examples: [
      { audience: 'child', good: 'Text size', bad: 'Text size buttons' },
      { audience: 'child', good: 'Reading help', bad: 'Options' },
      { audience: 'adult', good: 'Share the report', bad: 'Report button group' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Sıradaki butona geçer. Her buton kendi durağıdır.' },
      { keys: 'Enter, Boşluk', does: 'Odaktaki butona basar.' },
    ],
    says: ['Text size, group', 'Smaller, button', 'Captions, toggle button, pressed'],
    notes: ['Ok tuşu yoktur. İçinde okla gezilen tek duraklı sıra `Toolbar` bileşenidir.', 'Odak halkası bitişik komşunun altında kalmaz.'],
  },
  related: ['Button', 'IconButton', 'ToggleButton', 'Toolbar', 'SegmentedControl', 'ActionBar'],
} satisfies ComponentDoc;
