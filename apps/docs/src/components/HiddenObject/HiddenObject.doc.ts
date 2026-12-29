import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Gizli nesne oyunu: çocuk adını okuduğu nesneyi şehrin sahnesinde bulur.',
  when: ['Çocuk kelimeyi bir sahnenin içinde ararken.', 'Yeni bir şehre girince ilk kelimeler tanıtılırken.'],
  whenNot: [
    { text: 'Tek bir görsel hakkında soru sorulacaksa', use: 'AnswerGroup' },
    { text: 'Kelime çizimiyle eşleştirilecekse', use: 'MatchPair' },
    { text: 'Sahne yalnızca gösterilecekse', use: 'Image' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Sahne', selector: '.ds-hidden-object__scene', text: 'Her yerine dokunulur. İmleç nesnenin yerini ele vermez.' },
      { name: 'Cümle', selector: '.ds-hidden-object__line', text: 'Aranan nesneyi, ipucunu ya da bulunanı söyler.' },
      { name: 'Kalan', selector: '.ds-hidden-object__remaining', text: 'Bulunacak nesne sayısı.' },
      { name: 'Nesne listesi', selector: '.ds-hidden-object__list', text: 'Kelimeler. Klavye ve ekran okuyucu oyunu buradan oynar.' },
    ],
  },
  rules: [
    { id: 'clear-things', do: 'Nesneler sahnede kolayca seçiliyor.', dont: 'Pencere gibi sahnede defalarca geçen bir şey aranıyor.', why: 'Sahnede on pencere varken yalnızca birini saymak, doğru bakan çocuğa yanlış der.' },
    { id: 'few-objects', do: 'Bir sahnede üç dört nesne var.', dont: 'Bir sahnede dokuz nesne var.', why: 'Dar ekranda çok nesnenin dokunma alanları üst üste biner, liste de sahneyi ekrandan iter.' },
    { id: 'one-word', do: 'Listede tek kelime yazıyor.', dont: 'Listede nesnenin yeri de yazıyor.', why: 'Yerini söyleyen satır okumayı değil yön bulmayı ölçer. Yer, ipucuyla sahnede gösterilir.' },
  ],
  behavior: [
    { topic: 'Sıra', text: 'Beklenmez. Çocuk önce hangisini bulursa o sayılır.' },
    { topic: 'Hata hâli', text: 'Boş yere dokununca parmağın değdiği yerde bir pati izi belirip silinir. Dördüncü dokunuşta nesnenin yeri gösterilir.' },
    { topic: 'Liste', text: 'İlk dokunuş nesneyi seçer, ikincisi yerini gösterir, üçüncüsü bulundu sayar.' },
    { topic: 'Dokunma alanı', text: 'Küçük nesne 48 px’e tamamlanır. Üst üste binenlerden küçüğü öndedir.' },
    { topic: 'Kendi görselin', text: '`source` ile verilir. Oranı 16:9 olmalıdır, yoksa nesnelerin yeri kayar.' },
    { topic: 'Yer ölçüsü', text: '`x`, `y`, `width` ve `height` sahnenin sol üstünden 0 ile 1 arası verilir.' },
    { topic: 'Dar kap', text: 'Sahne kabını doldurur ve oranını korur, nesneler onunla küçülür. Cümle ve liste sahnenin altındadır, yatay telefonda yanına geçer.' },
    { topic: 'Uzun metin', text: 'Nesnenin adı listede alt satıra iner. Sahnenin üstüne yazı konmaz.' },
    { topic: 'Boş hâl', text: 'Hepsi bulununca liste kalkmaz, “You found them all.” yazar.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Bulununca', what: 'Halka nesnenin üstüne basar, işaret köşesine oturur. Tofy resmin alt kenarında şaşırır ve gider. Aranan nesnenin önünde durmaz: iki köşe de doluysa gelmez.', tokens: ['motion.place', 'motion.check', 'delay.answer'] },
      { when: 'Boş yere dokununca', what: 'Pati izi basılır ve silinir. Titreme ve ses yoktur.', tokens: ['motion.icon'] },
      { when: 'İpucunda', what: 'Halka nesnenin çevresinde bir kez basar ve orada kalır.', tokens: ['motion.place'] },
    ],
  },
  writing: {
    rules: ['Nesnenin adı küçük harfle ve tekil yazılır.', 'Alt metin sahneyi anlatır, aranan nesneleri saymaz.', 'Boş dokunuş sayısı çocuğa yazılmaz.'],
    examples: [
      { audience: 'child', good: 'Look here for the teapot.', bad: 'Wrong place! 3 tries left.' },
      { audience: 'child', good: 'You found the boat.', bad: 'Amazing!!! You are a genius!' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Listede sıradaki nesneye geçer. Sahneye girmez.' },
      { keys: 'Enter ya da Boşluk', does: 'Nesneyi seçer, yerini gösterir ve bulur.' },
    ],
    says: ['A ferry by the sea. A tea stand, image', 'Find the teapot.', 'teapot, button, current', 'Look here for the teapot, button', 'You found the teapot.'],
    notes: ['Sahne fare ve parmak içindir; aynı işin tamamı listeden yapılır.', 'Nesnenin adı İngilizce, çevresindeki cümle arayüzün dilinde okunur. Native’de ad tek dil taşır.', 'Halka koyu ve renkli iki çizgidir, her zeminde görünür.', 'Tofy süstür, ekran okuyucu onu atlar.'],
  },
  related: ['CharacterStage', 'MatchPair', 'GameCard', 'Image'],
} satisfies ComponentDoc;
