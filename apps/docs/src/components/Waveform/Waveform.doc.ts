import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Sesin sürdüğünü gösteren çubuklar.',
  when: ['Çocuk konuşurken onu duyduğumuz görünecekse.', 'Bir ses çalarken ekranda da bir şey kıpırdayacaksa.', 'Kısa bir sesin neresinde olunduğu gösterilecekse: `progress`.'],
  whenNot: [
    { text: 'Bir işin sürdüğü gösterilecekse', use: 'Spinner' },
    { text: 'Görevde ilerleme gösterilecekse', use: 'LessonProgress' },
    { text: 'Çocuk sesin içinde ileri geri gidecekse', use: 'AudioPlayer' },
  ],
  anatomy: {
    story: 'Listening',
    parts: [{ name: 'Çubuk', selector: '.tg-waveform__bar', text: 'Ses yükseldikçe uzar. Sessizlikte bir noktaya iner.' }],
  },
  rules: [
    { id: 'with-word', do: 'Dalganın yanında kelime de var.', dont: 'Ekranda yalnızca dalga var.', why: 'Dalga süstür ve ekran okuyucu onu atlar. Ne olduğunu yazı söyler.' },
    { id: 'not-score', do: 'Dalga yalnızca "duyuyorum" diyor.', dont: 'Dalga not gibi kullanılmış.', why: 'Yüksek ses iyi söyleyiş demek değildir. Sessiz konuşan çocuk kendini kötü hissetmemeli.' },
    { id: 'one-wave', do: 'Ekranda tek dalga.', dont: 'Her satırda ayrı bir dalga oynuyor.', why: 'Aynı anda kıpırdayan üç şeyden hiçbiri okunmaz. Yalnızca çalan ses oynar.' },
  ],
  behavior: [
    { topic: 'Dinlerken', text: 'Çubuklar `level` ile uzar. `useSpeech().level` doğrudan verilir.' },
    { topic: 'Çalarken', text: 'Çubuklar sırayla inip kalkar. Gerçek sesin ölçümü değildir.' },
    { topic: 'Azaltılmış hareket', text: 'Çubuklar durur. Ne olduğunu yanındaki yazı söyler.' },
    { topic: 'Dar kap', text: 'Boyu sabittir: `md` 68, `lg` 200 px. Kapla birlikte uzamaz ve daralmaz.' },
    { topic: 'Uzun metin', text: 'Yoktur: yazı taşımaz. Ne olduğunu yanındaki söz anlatır.' },
    { topic: 'Boş hâl', text: 'Ses yokken çubuklar kısa ve durgundur, yeri değişmez.' },
    { topic: 'Hata hâli', text: 'Yoktur: gelmeyen sesi `AudioButton` ya da `SpeakButton` söyler.' },
  ],
  motion: {
    story: 'Playing',
    moments: [
      { when: 'Ses yükselince', what: 'Çubuk uzar, alçalınca kısalır.', tokens: ['motion.state'] },
      { when: 'Çalarken', what: 'Çubuklar sırayla inip kalkar.', tokens: ['motion.icon', 'delay.step'] },
      { when: 'Ses bitince', what: 'Çubuklar yerlerine oturur.', tokens: ['motion.place'] },
    ],
  },
  writing: {
    rules: ['Dalganın kendi yazısı yoktur. Yanındaki yazı ne olduğunu söyler.'],
    examples: [
      { audience: 'child', good: 'I’m listening.', bad: 'Recording…' },
      { audience: 'adult', good: 'Lesson audio, 2 minutes', bad: 'Waveform' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Hiçbir şey söylenmez.'],
    notes: ['Ekran okuyucu dalgayı atlar. Durumu yanındaki yazı ya da buton söyler.'],
  },
  related: ['SpeakButton', 'AudioButton', 'AudioPlayer'],
} satisfies ComponentDoc;
