import type { TofyMotion } from '@tofygo/core';
import type { PawMotion } from '../src/types.ts';

interface Usage {
  use: string;
  avoid: string;
}

/** Hangi hareket nerede. Karar: docs/decisions/0011, marka: site/ai/tr/tofygo-hareket-ses-tr.md. */
export const tofyUsage: Record<TofyMotion, Usage> = {
  hello: { use: 'Karşılama ekranında ve uygulama açılırken.', avoid: 'Her ekran açılışında yinelenmez.' },
  'peek-in': { use: 'Kartın, hikâyenin ya da boş ekranın kenarında.', avoid: 'Cevap verilmeden önce soru ve şıkların yanında.' },
  breathe: { use: 'TofyStage içinde, iki hareketin arasında.', avoid: 'Okunan ekranda 4 saniyeden uzun sürmez.' },
  listen: { use: 'Ses çalarken, ekranda soru ve şık yokken.', avoid: 'Cevap verilmeden önce soru ve şıkların yanında.' },
  speak: { use: 'Kayıtlı bir İngilizce cümle çalarken.', avoid: 'Sessiz ekranda ya da soru ve şık görünürken.' },
  point: { use: 'Sıradaki adımı ya da ilk kez görülen butonu gösterirken.', avoid: 'Soru ve şık görünürken: cevabı gösterdiği sanılır.' },
  correct: { use: 'Yalnızca FeedbackBar içinde, doğru cevaptan sonra.', avoid: 'Görev ya da şehir bitince. Orada damga, pati çakma ve zıplama var.' },
  'not-yet': { use: 'Yalnızca FeedbackBar içinde, “henüz değil” cevabından sonra.', avoid: 'Hata mesajında ve silme uyarısında.' },
  think: { use: 'HintButton içinde, ipucu açılırken.', avoid: 'Yükleme ekranında.' },
  found: { use: 'Yalnızca Hidden Objects oyununda, nesne bulununca.', avoid: 'Sıradan bir doğru cevapta.' },
  stamp: { use: 'Celebration içinde, görev bitince. Pati çakmayla dönüşümlü.', avoid: 'Her soruda.' },
  'high-five': { use: 'Celebration içinde, görev bitince. Damgayla dönüşümlü.', avoid: 'Her soruda.' },
  jump: { use: 'Yalnızca şehir bitince.', avoid: 'Görev ya da soru bitince.' },
  walk: { use: 'JourneyMap üstünde, yeni şehre yürürken.', avoid: 'Yüklemede. Orada dolan pati var.' },
  'pass-by': { use: '480 px’ten dar ekranda, yeni şehre geçerken.', avoid: 'Sıradan ekran geçişinde.' },
  rest: { use: 'DayDone ekranında: gün sonu ve 20 dakikalık mola.', avoid: 'Çocuk çıkarken. Tofy geri çağırmaz.' },
};

export const pawUsage: Record<PawMotion, Usage & { alt: { en: string; tr: string } }> = {
  'paw-fill': {
    use: 'Dört beceri birlikte dolarken: tanıtım, video, kutlama.',
    avoid: 'Tek beceri bitince. Orada PawProgress yalnızca o parmağı doldurur.',
    alt: { en: 'A full paw print.', tr: 'Dört parmağı da dolu pati izi.' },
  },
  'paw-loading': {
    use: 'Bekleme bir saniyeyi aşınca.',
    avoid: 'Bir saniyeden kısa beklemede. Yüzde ve halka eklenmez.',
    alt: { en: 'A paw print fills toe by toe.', tr: 'Pati izi parmak parmak doluyor.' },
  },
  'stamp-press': {
    use: 'Şehri olmayan bir damga basılırken.',
    avoid: 'Şehir bitince. Orada o şehrin damgası basılır.',
    alt: { en: 'A yellow stamp with a paw print.', tr: 'Üstünde pati izi olan sarı damga.' },
  },
};
