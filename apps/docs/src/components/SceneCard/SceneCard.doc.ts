import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Konuşmanın geçtiği yer: şehrin sahnesi, konuşan komşu ve dinle butonu.',
  when: ['Dinleme sorusunun üstünde: çocuk kimi, nerede dinlediğini görür.', 'Bir konuşmadan birkaç soru sorulurken. Soru değişir, sahne kalır.'],
  whenNot: [
    { text: 'Çocuk cevabı resme bakarak bulacaksa', use: 'LearningImage' },
    { text: 'Nesneler sahnenin içinde aranacaksa', use: 'HiddenObject' },
    { text: 'Yalnızca soru cümlesi okunacaksa', use: 'QuestionHeader' },
    { text: 'Sesin süresi ve hızı da görünecekse', use: 'AudioPlayer' },
  ],
  anatomy: {
    story: 'Playing',
    parts: [
      { name: 'Sahne', selector: '.ds-scene-card__place', text: 'Şehrin çizimi. Yeri çizim gelmeden ayrılır, sayfa zıplamaz.' },
      { name: 'Konuşan', selector: '.ds-scene-card__person', text: 'Sağda duran komşu. Ses çalarken bir adım öne çıkar.' },
      { name: 'Ses', selector: '.ds-scene-card__voice', text: 'Konuşanın yanındaki dalga. Yalnızca ses çalarken görünür.' },
      { name: 'Oyuk', selector: '.ds-scene-card__notch', text: 'Butonun oturduğu boşluk. Zeminin rengindedir, buton çizimin üstüne binmez.' },
      { name: 'Dinle butonu', selector: '.ds-audio-button', text: 'Konuşmayı baştan çalar. Ses verilmezse oyuğuyla birlikte çizilmez.' },
    ],
  },
  rules: [
    { id: 'no-clue', do: 'Komşunun elinde cevap yok.', dont: 'Soru şemsiyeyi soruyor, komşu şemsiye tutuyor.', why: 'Resim cevabı gösterirse çocuk dinlemez, bakar. Konuşanı seçerken eline ve başına bakın.' },
    { id: 'same-place', do: 'Aynı konuşmanın iki sorusunda sahne aynı.', dont: 'Her soruda başka bir şehir.', why: 'Sahne konuşmanın yeridir. Değişirse çocuk yeni bir konuşma başladı sanır.' },
    { id: 'one-button', do: 'Dinle butonu kartta.', dont: 'Kartta da soruda da dinle butonu var.', why: 'İkisi aynı sesi çalar. Çocuk hangisine basacağını düşünmez.' },
    { id: 'no-character', do: 'Kartta yalnızca şehrin komşusu var.', dont: 'Komşunun yanında Tofy de duruyor.', why: 'Tofy cevaptan önce görünmez. İki yüz olursa çocuk kimi dinleyeceğini bilemez.' },
  ],
  behavior: [
    { topic: 'Ses', text: '`audio` dosyanın yeridir, kart kendisi çalar. Telefonda `require` de olur.' },
    { topic: 'Çubukla aynı ses', text: 'Çubuktaki “Listen” aynı sesi çalacaksa `audio` yerine `useAudio` sonucu verilir. Hangi butona basılırsa basılsın komşu konuşur.' },
    { topic: 'Kendi çalıcınız', text: 'Sesi başka bir çalıcı çalıyorsa `onListen` ve `playing` verilir.' },
    { topic: 'Üç boy', text: '`lg` sahnenin tamamıdır. `md` alçaktır, göğün üstü ve yerin altı kırpılır. `fill` telefon içindir: `Stack grow` içinde sorudan ve şıklardan kalan yeri alır. Uzun telefonda 4:3’e kadar uzar, yanları kırpılır. Yer iyice azalınca resim dinle butonunun yanına geçer.' },
    { topic: 'Yeni soru', text: 'Kartı ScreenTransition’ın dışına koyun. Soru değişirken sahne ve konuşan yerinde kalır.' },
    { topic: 'Dar kap', text: 'Kart 240 px’ten darsa resim çekilir, dinle butonu kalır. Sınır yazıyla büyür: %200 yazıda telefonda yer şıklara kalır.' },
    { topic: 'Uzun metin', text: 'Kartta yazı durmaz. Tek cümlesi ses hatasıdır, o da kartın altında alt satıra iner.' },
    { topic: 'Boş hâl', text: 'Konuşan verilmezse kart yeri ve sesi gösterir. Marka şehri çizmemişse yalnızca buton kalır; ekran bunu `hasScene` ile önceden bilir.' },
    { topic: 'Hata hâli', text: 'Ses gelmezse buton bunu kartın altında söyler ve dokununca yeniden dener. Buton yerinden oynamaz.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Ses başlayınca', what: 'Konuşan ağırca 1,12 katına büyür, ayağı yerden kalkmaz. Dalga yanında belirir.', tokens: ['motion.lift', 'motion.fade'] },
      { when: 'Ses durunca', what: 'Konuşan hızla eski boyuna iner, dalga silinir.', tokens: ['motion.press-in', 'motion.fade'] },
      { when: 'Azaltılmış harekette', what: 'Konuşan büyümez. Çaldığını dalga gösterir.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['`alt` verirseniz önce yeri, sonra kimin ne yaptığını yazın.', 'Konuşmanın konusunu ve cevabını yazmayın.'],
    examples: [
      { audience: 'child', good: 'Cairo: A woman counts coins at the market.', bad: 'A woman talks about a school trip.' },
      { audience: 'child', good: 'Listen to the talk', bad: 'Play audio' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Enter ya da Boşluk', does: 'Dinle butonundayken konuşmayı baştan çalar.' }],
    says: ['Cairo: A woman counts coins at the market., image', 'Listen to the talk, button'],
    notes: ['Sahne bilgidir: okuyucu kimin nerede olduğunu tek cümlede söyler. Evler, vapur ve dalga ayrıca okunmaz.', 'Dar kapta resim çekilir, cümlesi okuyucuya kalır.', 'Okuma sırası önce yer, sonra dinle butonu, sonra sorudur.'],
  },
  related: ['QuestionHeader', 'AudioButton', 'Waveform', 'FeedbackBar', 'LearningImage'],
} satisfies ComponentDoc;
