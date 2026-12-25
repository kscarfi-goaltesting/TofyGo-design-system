import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir.',
  when: ['Açılış, giriş ve paylaşım ekranında uygulamanın kim olduğunu söylemek için.', 'Ebeveyn raporunun ve basılacak bir sayfanın altında.'],
  whenNot: [
    { text: 'Çocuk zaten uygulamanın içindeyse: her ekranda logo durmaz', use: 'PageHeader' },
    { text: 'Tofy bir şey anlatacaksa', use: 'CharacterStage' },
    { text: 'Yalnızca bir süs gerekiyorsa: dev pati izi', use: 'Surface' },
  ],
  anatomy: {
    story: 'Horizontal',
    parts: [
      { name: 'Uygulama simgesi', selector: '.ds-logo__icon', text: 'Yatayda yazıyla aynı yükseklikte, dikeyde yazının yarı genişliğinde.' },
      { name: 'Yazı', selector: '.ds-logo__word', text: 'Bir çizimdir, yazı tipiyle kurulmaz.' },
    ],
  },
  rules: [
    { id: 'space', do: 'Dört yanında bir "o" kadar boşluk var.', dont: 'Yazı logoya yapışmış.', why: 'Boşluk logonun parçasıdır. En az payı logo genişliğinin %17’sidir.' },
    { id: 'once', do: 'Logo ekranda bir kez duruyor.', dont: 'Her kartın başında logo var.', why: 'Çocuk hangi uygulamada olduğunu zaten bilir. Tekrarlanan logo içeriğin yerini yer.' },
    { id: 'typed', do: 'Logo dosyadan geliyor.', dont: 'Logo klavyeyle yazılmış.', why: 'Baloo 2 logoya benzer ama aynı değildir. Yazıyla kurulan logo her ekranda başka görünür.' },
  ],
  behavior: [
    { topic: 'Boy', text: 'Boy, yazının yüksekliğidir: 32, 48 ve 96 px. Simge buna göre büyür.' },
    { topic: 'Renk', text: 'Açık yüzeyde iki renk, gecede açık renkler, dolu renkli yüzeyde tek renk olur. Seçmek gerekmez.' },
    { topic: 'Zemin', text: 'Yalnızca düz renkte durur. Fotoğrafın ve desenin üstüne konmaz, çünkü açık ve koyu yerler harfleri böler.' },
    { topic: 'Dar kap', text: 'Sığmazsa oranını bozmadan küçülür. 64 px altında harfler okunmaz, kendiliğinden uygulama simgesine geçer. Yer açılınca yazı döner.' },
    { topic: 'Tek renk', text: '`mono` yalnızca yazıyı çizer. Uygulama simgesinin tek renkli hâli yoktur, bu yüzden dar kapta da yazı kalır.' },
    { topic: 'Uzun metin', text: 'Yoktur: logo tek bir çizimdir, dile göre değişmez.' },
    { topic: 'Boş hâl', text: 'Yoktur: logo hiçbir şey beklemeden çizilir.' },
    { topic: 'Hata hâli', text: 'Yoktur: çizim paketin içindedir, sonradan inmez.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Metinde ad bitişik ve büyük G ile yazılır: TofyGo.', 'Yanında ad yazıyorsa `decorative` verilir.'],
    examples: [
      { audience: 'child', good: 'Welcome to TofyGo', bad: 'Welcome to tofy go' },
      { audience: 'adult', good: 'TofyGo report', bad: 'TOFYGO REPORT' },
    ],
  },
  accessibility: { keyboard: [], says: ['TofyGo, image'], notes: ['Yüksek kontrast modunda harfler sistemin yazı rengini alır.'] },
  related: ['Surface', 'PageHeader', 'CharacterStage'],
} satisfies ComponentDoc;
