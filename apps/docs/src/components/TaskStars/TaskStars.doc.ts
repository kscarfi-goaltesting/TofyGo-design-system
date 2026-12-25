import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Biten bir görevin dört üzerinden kaç yıldız aldığını gösterir.',
  when: ['Görev bitince sonuç ekranında.', 'Görev listesinde ya da raporda biten görevin yanında.'],
  whenNot: [
    { text: 'Şehrin becerileri gösterilecekse', use: 'SkillProgress' },
    { text: 'Toplanan bir sayı gösterilecekse', use: 'InkCounter' },
    { text: 'Dersin neresinde olunduğu gösterilecekse', use: 'LessonProgress' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Dolu yıldız', selector: '.ds-task-stars__full', text: 'Kazanılan yıldız. Biten görevde en az bir tane vardır.' },
      { name: 'Yıldızın yeri', selector: '.ds-task-stars__star', text: 'Dört yer hep durur. Boş yıldız açık liladır.' },
    ],
  },
  rules: [
    { id: 'after', do: 'Yıldızlar görev bitince görünür.', dont: 'Yıldızlar soru sorulurken ekranda.', why: 'Soru sırasında yıldız gören çocuk kelimeyi değil yıldızı düşünür.' },
    { id: 'no-comment', do: 'Kaç yıldız olduğu yazmaz ya da "3 stars" yazar.', dont: '"1 star missing" yazıyor.', why: 'Boş yıldız bir kusur değildir. Adı konunca çocuk kazandığını değil kaçırdığını görür.' },
    { id: 'stars-once', do: 'Yıldızlar yalnızca kazanıldığı anda oynar.', dont: 'Listede her açılışta yıldızlar yeniden dökülüyor.', why: 'Her gün gördüğü hareket çocuğa bir şey anlatmaz, listeyi okumasını geciktirir.' },
  ],
  behavior: [
    { topic: 'Boylar', text: '24 px listede, 32 px kartta, 56 px sonuç ekranında durur.' },
    { topic: 'Büyük boy', text: 'Ortadaki iki yıldız yukarı kalkar: dördü patinin parmakları gibi dizilir.' },
    { topic: 'Dar kap', text: 'Dört yıldız birlikte küçülür, alt satıra inmez.' },
    { topic: 'Uzun metin', text: 'Yoktur: yazısı görünmez, ekran okuyucu “3 stars” der.' },
    { topic: 'Boş hâl', text: 'Alınmamış yıldız açık liladır. Biten görev en az bir yıldız alır.' },
    { topic: 'Hata hâli', text: 'Yoktur: yıldız geri alınmaz ve eksik diye anlatılmaz.' },
  ],
  motion: {
    story: 'Landing',
    moments: [
      { when: 'Görev bitince', what: 'Yıldızlar soldan sağa, 110 ms arayla yerine oturur.', tokens: ['motion.place', 'delay.segment'] },
      { when: 'Ekrana dokununca', what: 'Bütün yıldızlar hemen yerindedir.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Yıldızın yanına övgü ya da eleştiri yazılmaz.', 'Görevin adı başlıkta yazar.'],
    examples: [
      { audience: 'child', good: 'Market day is done!', bad: 'Only 3 stars. Try harder!' },
      { audience: 'adult', good: 'Market day, 3 stars', bad: '75% success' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['3 stars, image'],
    notes: ['Boş yıldızlar okunmaz.', 'Hareketi azaltan çocukta yıldızlar birlikte belirir.'],
  },
  related: ['SkillProgress', 'InkCounter', 'Celebration', 'ReportCard'],
} satisfies ComponentDoc;
